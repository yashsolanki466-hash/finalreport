#!/usr/bin/env python3
"""
Publication-Quality 300 DPI Figure Generator for NGS_260213_RNASeq
Reads from the existing Logfc_1_deliverables directory WITHOUT modifying any existing files,
and writes all outputs into a new folder: ./Publication_Figures_300DPI/

Addresses all 11 reviewer requirements:
1. Large fonts, thick black outlines/axes, high-contrast colorblind-safe colors.
2. Saves every figure in both 300 DPI TIFF (LZW) and 300 DPI JPEG.
3. PCA plot with large labels and clean group styling.
4. PCoA plots (Pearson & Spearman distance) WITHOUT "Clustering Pearson/Spearman Correlations" titles,
   and strips "larvae" from sample labels (e.g., C1, C2, C3).
5. Static MA & Volcano plots WITHOUT "No gene selected for labelling...".
6. Re-filters DEGs at |log2FC| > 1 and p-value < 0.05 across all comparisons.
7. Venn diagrams for significant Up & Down DEGs of LD vs Control and HD vs Control.
8. Biological-replicate heatmaps (Top 30 Up+Down DEGs with readable Gene / MSTRG labels).
9. Re-plots GO & KEGG enrichment barplots and dotplots from Enrichment/*.xlsx with large fonts & black outlines.
"""

from __future__ import annotations

import os
import re
import glob
import warnings
from pathlib import Path
from typing import Optional, List, Dict

import numpy as np
import pandas as pd
import matplotlib as mpl
import matplotlib.pyplot as plt
from matplotlib.patches import Patch
from scipy.spatial.distance import pdist, squareform
from scipy.cluster.hierarchy import linkage, leaves_list
from sklearn.decomposition import PCA
from sklearn.manifold import MDS

try:
    from matplotlib_venn import venn2
    HAS_VENN = True
except ImportError:
    HAS_VENN = False
    print("[WARN] matplotlib-venn not installed; install with `pip install matplotlib-venn` for Venn diagrams.")

warnings.filterwarnings("ignore")

# ==============================================================================
# GLOBAL PUBLICATION STYLE
# ==============================================================================
mpl.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["DejaVu Sans", "Arial", "Helvetica"],
    "font.size": 14,
    "font.weight": "bold",
    "axes.titlesize": 17,
    "axes.titleweight": "bold",
    "axes.labelsize": 16,
    "axes.labelweight": "bold",
    "axes.linewidth": 1.6,
    "axes.edgecolor": "black",
    "xtick.labelsize": 13,
    "ytick.labelsize": 13,
    "xtick.major.width": 1.4,
    "ytick.major.width": 1.4,
    "xtick.major.size": 6,
    "ytick.major.size": 6,
    "legend.fontsize": 13,
    "legend.title_fontsize": 14,
    "legend.frameon": True,
    "legend.edgecolor": "black",
    "figure.facecolor": "white",
    "axes.facecolor": "white",
})

# High-contrast Okabe-Ito / publication palette
COLOR_UP = "#D55E00"      # High-contrast vermilion / red-orange
COLOR_DOWN = "#0072B2"    # High-contrast deep blue
COLOR_NS = "#8C8C8C"      # Neutral medium gray
GROUP_PALETTE = {
    "Control": "#0072B2", # Blue
    "LD": "#E69F00",      # Orange/Amber
    "HD": "#D55E00",      # Red-orange
}
EXTRA_COLORS = ["#009E73", "#CC79A7", "#56B4E9", "#000000"]

LOG2FC_CUTOFF = 1.0
PVAL_CUTOFF = 0.05


def save_pub_fig(fig: plt.Figure, out_base: Path) -> None:
    """Save figure as both 300 DPI TIFF (LZW) and 300 DPI JPEG without touching existing dirs."""
    out_base.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(
        str(out_base) + ".tiff",
        dpi=300,
        bbox_inches="tight",
        format="tiff",
        pil_kwargs={"compression": "tiff_lzw"},
    )
    fig.savefig(
        str(out_base) + ".jpg",
        dpi=300,
        bbox_inches="tight",
        format="jpeg",
        pil_kwargs={"quality": 95},
    )
    plt.close(fig)


def clean_sample_label(name: str) -> str:
    """Remove 'larvae' and excess separators, keeping e.g. C1, C2, C3, LD1, HD1."""
    s = str(name).strip()
    s = re.sub(r"[_\-\s]*larvae[_\-\s]*", "", s, flags=re.IGNORECASE)
    s = re.sub(r"\s+", " ", s).strip(" _-")
    return s


def infer_group(sample_label: str) -> str:
    s = sample_label.upper()
    if s.startswith("C") or "CTRL" in s or "CONTROL" in s:
        return "Control"
    if s.startswith("LD") or "LOW" in s:
        return "LD"
    if s.startswith("HD") or "HIGH" in s:
        return "HD"
    return re.sub(r"\d+$", "", sample_label) or "Other"


def find_col(df: pd.DataFrame, candidates: List[str]) -> Optional[str]:
    lower_map = {str(c).strip().lower(): c for c in df.columns}
    for cand in candidates:
        if cand.lower() in lower_map:
            return lower_map[cand.lower()]
    for cand in candidates:
        for lc, orig in lower_map.items():
            if cand.lower() in lc:
                return orig
    return None


def style_axes(ax: plt.Axes) -> None:
    for spine in ax.spines.values():
        spine.set_visible(True)
        spine.set_color("black")
        spine.set_linewidth(1.6)
    ax.tick_params(colors="black", width=1.4, length=6)


# ==============================================================================
# 1. PCA & PCoA FROM transcript_count_matrix.csv
# ==============================================================================
def run_pca_pcoa(count_csv: Path, out_dir: Path) -> Optional[pd.DataFrame]:
    if not count_csv.exists():
        print(f"[SKIP] Count matrix not found: {count_csv}")
        return None

    df = pd.read_csv(count_csv, sep=None, engine="python")
    id_col = df.columns[0]
    df = df.set_index(id_col)
    df.index = df.index.astype(str).str.strip()

    # Coerce sample columns to numeric (handles TSV/CSV or stringified numbers)
    numeric_cols = {}
    for col in df.columns:
        ser = pd.to_numeric(df[col], errors="coerce")
        if ser.notna().sum() >= max(1, int(0.5 * len(df))):
            numeric_cols[col] = ser
    num_df = pd.DataFrame(numeric_cols, index=df.index).fillna(0.0)
    num_df.columns = [clean_sample_label(c) for c in num_df.columns]
    print(f"[INFO] Count matrix loaded: {num_df.shape[0]} transcripts x {num_df.shape[1]} samples -> {list(num_df.columns)}")

    if num_df.shape[0] < 2 or num_df.shape[1] < 2:
        print(f"[WARN] Count matrix too small for PCA/PCoA ({num_df.shape}). Columns in file: {list(df.columns)}")
        return None

    # Filter out all-zero transcripts, log2(CPM + 1) normalize
    num_df = num_df[num_df.sum(axis=1) > 0]
    lib_sizes = num_df.sum(axis=0).replace(0, 1)
    cpm = num_df.div(lib_sizes, axis=1) * 1e6
    log_cpm = np.log2(cpm + 1.0)

    # Top 1000 most variable genes for PCA/PCoA
    top_var = log_cpm.var(axis=1).sort_values(ascending=False).head(min(1000, len(log_cpm))).index
    mat = log_cpm.loc[top_var].T  # samples x genes

    samples = list(mat.index)
    groups = [infer_group(s) for s in samples]
    unique_groups = list(dict.fromkeys(groups))
    color_map = {}
    extra_idx = 0
    for g in unique_groups:
        if g in GROUP_PALETTE:
            color_map[g] = GROUP_PALETTE[g]
        else:
            color_map[g] = EXTRA_COLORS[extra_idx % len(EXTRA_COLORS)]
            extra_idx += 1

    # --- PCA ---
    pca = PCA(n_components=2)
    coords = pca.fit_transform(mat.values)
    var_exp = pca.explained_variance_ratio_ * 100

    fig, ax = plt.subplots(figsize=(7.5, 6.2))
    for g in unique_groups:
        idx = [i for i, grp in enumerate(groups) if grp == g]
        ax.scatter(
            coords[idx, 0], coords[idx, 1],
            s=180, c=color_map[g], edgecolors="black", linewidths=1.5, label=g, zorder=3
        )
    for i, s in enumerate(samples):
        ax.annotate(
            s, (coords[i, 0], coords[i, 1]),
            xytext=(7, 7), textcoords="offset points",
            fontsize=13, fontweight="bold", color="black"
        )
    ax.axhline(0, color="#CCCCCC", linestyle="--", linewidth=1.0, zorder=1)
    ax.axvline(0, color="#CCCCCC", linestyle="--", linewidth=1.0, zorder=1)
    ax.set_xlabel(f"PC1 ({var_exp[0]:.1f}% variance)")
    ax.set_ylabel(f"PC2 ({var_exp[1]:.1f}% variance)")
    ax.set_title("PCA of Sample Expression Profiles")
    ax.legend(title="Group", loc="best", frameon=True)
    style_axes(ax)
    save_pub_fig(fig, out_dir / "PCA_Plot")

    # --- PCoA (Pearson & Spearman, NO 'Clustering ... Correlations' heading) ---
    for method in ["pearson", "spearman"]:
        corr = mat.T.corr(method=method)
        dist = np.clip(1.0 - corr.values, 0.0, 2.0)
        np.fill_diagonal(dist, 0.0)
        mds = MDS(n_components=2, dissimilarity="precomputed", random_state=42)
        pcoa_coords = mds.fit_transform(dist)

        fig, ax = plt.subplots(figsize=(7.5, 6.2))
        for g in unique_groups:
            idx = [i for i, grp in enumerate(groups) if grp == g]
            ax.scatter(
                pcoa_coords[idx, 0], pcoa_coords[idx, 1],
                s=180, c=color_map[g], edgecolors="black", linewidths=1.5, label=g, zorder=3
            )
        for i, s in enumerate(samples):
            ax.annotate(
                s, (pcoa_coords[i, 0], pcoa_coords[i, 1]),
                xytext=(7, 7), textcoords="offset points",
                fontsize=13, fontweight="bold", color="black"
            )
        ax.axhline(0, color="#CCCCCC", linestyle="--", linewidth=1.0, zorder=1)
        ax.axvline(0, color="#CCCCCC", linestyle="--", linewidth=1.0, zorder=1)
        ax.set_xlabel("PCoA 1")
        ax.set_ylabel("PCoA 2")
        # Intentionally NO 'Clustering Pearson/Spearman Correlations' title per reviewer instruction #4
        ax.set_title(f"PCoA ({method.capitalize()} Distance)")
        ax.legend(title="Group", loc="best", frameon=True)
        style_axes(ax)
        save_pub_fig(fig, out_dir / f"PCoA_{method.capitalize()}")

    print(f"[OK] Saved PCA and PCoA plots to {out_dir}")
    return log_cpm


# ==============================================================================
# 2. LOAD & RE-FILTER DEGs (|log2FC| > 1 and p-value < 0.05) + MA + VOLCANO
# ==============================================================================
def infer_comparison_name(filepath: Path, df: pd.DataFrame) -> str:
    stem = filepath.stem
    if "Comparison1" in stem or "C1" in stem:
        return "LD_vs_Control"
    if "Comparison2" in stem or "C2" in stem:
        return "HD_vs_Control"
    if "Comparison3" in stem or "C3" in stem:
        return "HD_vs_LD"
    return stem.replace("_DGE", "")


def process_dge_tables(dge_dir: Path, out_root: Path) -> Dict[str, dict]:
    dge_files = sorted(dge_dir.glob("*_DGE.xlsx"))
    results = {}

    for f in dge_files:
        if "Significant" in f.name:
            continue
        df = pd.read_excel(f)
        comp = infer_comparison_name(f, df)

        id_col = find_col(df, ["transcript_id", "gene_id", "MSTRG", "Transcript", "Gene", "ID"]) or df.columns[0]
        name_col = find_col(df, ["gene_name", "Gene_Symbol", "Symbol", "Annotation", "Description"])
        fc_col = find_col(df, ["log2FoldChange", "logFC", "log2FC", "FoldChange"])
        pval_col = find_col(df, ["pvalue", "PValue", "p_value", "pval", "P.Value"])
        expr_col = find_col(df, ["logCPM", "baseMean", "AveExpr", "mean"])

        if not fc_col or not pval_col:
            print(f"[WARN] Missing log2FC or pvalue column in {f.name}. Columns: {list(df.columns)}")
            continue

        work = df.copy()
        work[fc_col] = pd.to_numeric(work[fc_col], errors="coerce")
        work[pval_col] = pd.to_numeric(work[pval_col], errors="coerce")
        work = work.dropna(subset=[fc_col, pval_col])

        work["_status"] = "NS"
        work.loc[(work[fc_col] > LOG2FC_CUTOFF) & (work[pval_col] < PVAL_CUTOFF), "_status"] = "Up"
        work.loc[(work[fc_col] < -LOG2FC_CUTOFF) & (work[pval_col] < PVAL_CUTOFF), "_status"] = "Down"

        sig = work[work["_status"] != "NS"].copy()
        up_ids = set(work.loc[work["_status"] == "Up", id_col].astype(str))
        down_ids = set(work.loc[work["_status"] == "Down", id_col].astype(str))

        # Save filtered DEG tables cleanly
        tbl_dir = out_root / "07_Filtered_DEG_Tables"
        tbl_dir.mkdir(parents=True, exist_ok=True)
        sig.drop(columns=["_status"]).to_excel(tbl_dir / f"{comp}_Significant_log2FC1_p005.xlsx", index=False)

        results[comp] = {
            "df": work, "sig": sig, "up_ids": up_ids, "down_ids": down_ids,
            "id_col": id_col, "name_col": name_col, "fc_col": fc_col,
            "pval_col": pval_col, "expr_col": expr_col,
        }
        print(f"[OK] {comp}: {len(up_ids)} Up, {len(down_ids)} Down (|log2FC| > 1, p < 0.05)")

        # --- MA Plot (NO "No gene selected for labelling...") ---
        if expr_col:
            x_vals = pd.to_numeric(work[expr_col], errors="coerce").fillna(0)
            if "basemean" in expr_col.lower():
                x_vals = np.log2(x_vals + 1.0)
                x_label = "log2(BaseMean + 1)"
            else:
                x_label = expr_col
        else:
            x_vals = np.arange(len(work))
            x_label = "Transcript Index"

        fig, ax = plt.subplots(figsize=(8.2, 6.2))
        for st, col, z, sz in [("NS", COLOR_NS, 1, 14), ("Down", COLOR_DOWN, 2, 22), ("Up", COLOR_UP, 3, 22)]:
            m = work["_status"] == st
            lbl = f"{st} ({m.sum()})"
            ax.scatter(x_vals[m], work.loc[m, fc_col], c=col, s=sz, alpha=0.8, edgecolors="none", label=lbl, zorder=z)
        ax.axhline(LOG2FC_CUTOFF, color="black", linestyle="--", linewidth=1.2)
        ax.axhline(-LOG2FC_CUTOFF, color="black", linestyle="--", linewidth=1.2)
        ax.axhline(0, color="black", linestyle="-", linewidth=0.9)
        ax.set_xlabel(x_label)
        ax.set_ylabel("log2 Fold Change")
        ax.set_title(f"{comp.replace('_', ' ')} — MA Plot")
        ax.legend(loc="upper right", markerscale=1.8, frameon=True)
        style_axes(ax)
        save_pub_fig(fig, out_root / "02_MA_Plots" / f"{comp}_MA")

        # --- Volcano Plot (NO "No gene selected for labelling...") ---
        neg_log_p = -np.log10(np.clip(work[pval_col].values, 1e-300, 1.0))
        fig, ax = plt.subplots(figsize=(8.2, 6.5))
        for st, col, z, sz in [("NS", COLOR_NS, 1, 14), ("Down", COLOR_DOWN, 2, 22), ("Up", COLOR_UP, 3, 22)]:
            m = (work["_status"] == st).values
            lbl = f"{st} ({m.sum()})"
            ax.scatter(work.loc[m, fc_col], neg_log_p[m], c=col, s=sz, alpha=0.8, edgecolors="none", label=lbl, zorder=z)
        ax.axvline(LOG2FC_CUTOFF, color="black", linestyle="--", linewidth=1.2)
        ax.axvline(-LOG2FC_CUTOFF, color="black", linestyle="--", linewidth=1.2)
        ax.axhline(-np.log10(PVAL_CUTOFF), color="black", linestyle="--", linewidth=1.2)
        ax.set_xlabel("log2 Fold Change")
        ax.set_ylabel("-log10(p-value)")
        ax.set_title(f"{comp.replace('_', ' ')} — Volcano Plot")
        ax.legend(loc="upper right", markerscale=1.8, frameon=True)
        style_axes(ax)
        save_pub_fig(fig, out_root / "03_Volcano_Plots" / f"{comp}_Volcano")

    return results


# ==============================================================================
# 3. VENN DIAGRAMS (LD vs Control & HD vs Control — Up and Down)
# ==============================================================================
def make_venn_diagrams(dge_results: dict, out_dir: Path) -> None:
    if not HAS_VENN:
        return
    ld = dge_results.get("LD_vs_Control")
    hd = dge_results.get("HD_vs_Control")
    if not ld or not hd:
        print("[WARN] Could not find both LD_vs_Control and HD_vs_Control for Venn diagram.")
        return

    fig, axes = plt.subplots(1, 2, figsize=(13, 6))
    for ax, key, title, colors in [
        (axes[0], "up_ids", "Upregulated DEGs\n(log2FC > 1, p < 0.05)", ("#E69F00", "#D55E00")),
        (axes[1], "down_ids", "Downregulated DEGs\n(log2FC < -1, p < 0.05)", ("#56B4E9", "#0072B2")),
    ]:
        v = venn2(
            [ld[key], hd[key]],
            set_labels=("LD vs Control", "HD vs Control"),
            set_colors=colors,
            alpha=0.65,
            ax=ax,
        )
        for text in v.set_labels:
            if text:
                text.set_fontsize(15)
                text.set_fontweight("bold")
        for text in v.subset_labels:
            if text:
                text.set_fontsize(16)
                text.set_fontweight("bold")
        for patch in v.patches:
            if patch:
                patch.set_edgecolor("black")
                patch.set_linewidth(1.8)
        ax.set_title(title, fontsize=16, fontweight="bold", pad=12)

    fig.tight_layout(w_pad=3.0)
    save_pub_fig(fig, out_dir / "Venn_LD_vs_HD_UpDown")
    print(f"[OK] Saved Venn diagram to {out_dir}")


# ==============================================================================
# 4. BIOLOGICAL REPLICATE HEATMAPS (Top 30 Up + Down DEGs)
# ==============================================================================
def make_heatmaps(dge_results: dict, log_cpm: Optional[pd.DataFrame], out_dir: Path, top_n: int = 30) -> None:
    if log_cpm is None:
        print("[SKIP] Heatmaps skipped because transcript_count_matrix.csv was not loaded.")
        return

    for comp, info in dge_results.items():
        sig = info["sig"].copy()
        if sig.empty:
            continue
        id_col = info["id_col"]
        name_col = info["name_col"]
        fc_col = info["fc_col"]
        pval_col = info["pval_col"]

        # Select balanced top Up and Down DEGs sorted by p-value
        half = top_n // 2
        up_top = sig[sig[fc_col] > 0].sort_values(pval_col).head(half)
        dw_top = sig[sig[fc_col] < 0].sort_values(pval_col).head(top_n - len(up_top))
        top_df = pd.concat([up_top, dw_top], axis=0)

        gene_ids = top_df[id_col].astype(str).tolist()
        matched_ids = [g for g in gene_ids if g in log_cpm.index]
        if len(matched_ids) < 2:
            print(f"[WARN] Too few matched IDs in count matrix for {comp} heatmap.")
            continue

        # Select relevant biological replicates for this comparison
        parts = comp.split("_vs_")
        if len(parts) == 2:
            g1, g2 = parts[0], parts[1]
            cols = [c for c in log_cpm.columns if infer_group(c) in (g1, g2)]
            if len(cols) < 2:
                cols = list(log_cpm.columns)
        else:
            cols = list(log_cpm.columns)

        # Sort columns cleanly by group then replicate number
        cols = sorted(cols, key=lambda c: (infer_group(c), c))
        mat = log_cpm.loc[matched_ids, cols].copy()

        # Row-wise Z-score
        row_std = mat.std(axis=1).replace(0, 1)
        z_mat = mat.sub(mat.mean(axis=1), axis=0).div(row_std, axis=0)

        # Build readable labels: GeneSymbol (MSTRG.xxx) or MSTRG.xxx
        label_lookup = {}
        for _, r in top_df.iterrows():
            gid = str(r[id_col])
            gname = str(r[name_col]).strip() if name_col and pd.notna(r[name_col]) else ""
            if gname and gname.lower() not in ("nan", "na", "-", "none", gid.lower()):
                label_lookup[gid] = f"{gname} ({gid})"
            else:
                label_lookup[gid] = gid

        # Cluster rows hierarchically
        row_order = leaves_list(linkage(z_mat.values, method="ward"))
        z_mat = z_mat.iloc[row_order]
        y_labels = [label_lookup.get(g, g) for g in z_mat.index]

        fig_h = max(7.5, 0.34 * len(z_mat) + 2.2)
        fig_w = max(7.0, 0.85 * len(cols) + 4.5)
        fig, ax = plt.subplots(figsize=(fig_w, fig_h))
        im = ax.imshow(z_mat.values, aspect="auto", cmap="RdBu_r", vmin=-2.0, vmax=2.0)

        # Gridlines between cells for crisp Frontiers-style clarity
        ax.set_xticks(np.arange(len(cols)))
        ax.set_xticklabels(cols, fontsize=13, fontweight="bold", rotation=35, ha="right")
        ax.set_yticks(np.arange(len(y_labels)))
        ax.set_yticklabels(y_labels, fontsize=11, fontweight="bold")

        ax.set_xticks(np.arange(-0.5, len(cols), 1), minor=True)
        ax.set_yticks(np.arange(-0.5, len(z_mat), 1), minor=True)
        ax.grid(which="minor", color="black", linestyle="-", linewidth=0.7)
        ax.tick_params(which="minor", bottom=False, left=False)

        cbar = fig.colorbar(im, ax=ax, fraction=0.04, pad=0.04)
        cbar.set_label("Row Z-score", fontsize=13, fontweight="bold")
        cbar.ax.tick_params(labelsize=12)
        cbar.outline.set_edgecolor("black")
        cbar.outline.set_linewidth(1.2)

        ax.set_title(f"{comp.replace('_', ' ')} — Top {len(z_mat)} Significant DEGs", pad=14)
        style_axes(ax)
        save_pub_fig(fig, out_dir / f"{comp}_Top{len(z_mat)}_Heatmap")

    print(f"[OK] Saved biological-replicate heatmaps to {out_dir}")


# ==============================================================================
# 5. ENRICHMENT BARPLOTS & DOTPLOTS (GO & KEGG)
# ==============================================================================
def make_enrichment_plots(enrich_dir: Path, out_dir: Path) -> None:
    if not enrich_dir.exists():
        print(f"[SKIP] Enrichment directory not found: {enrich_dir}")
        return

    xlsx_files = sorted(enrich_dir.glob("*.xlsx"))
    for f in xlsx_files:
        df = pd.read_excel(f)
        if df.empty:
            continue

        term_col = find_col(df, ["Pathway", "Term", "Description", "GO_Term", "Name"])
        count_col = find_col(df, ["nGenes", "Count", "N. of Genes", "GeneRatio", "Genes"])
        fdr_col = find_col(df, ["Enrichment FDR", "FDR", "padj", "p.adjust", "pvalue", "PValue"])
        fe_col = find_col(df, ["Fold Enrichment", "FoldEnrichment", "RichFactor"])

        if not term_col or not count_col:
            print(f"[WARN] Skipping {f.name}: missing Term/Count columns ({list(df.columns)})")
            continue

        work = df.copy()
        work[count_col] = pd.to_numeric(work[count_col], errors="coerce")
        work = work.dropna(subset=[term_col, count_col])
        if work.empty:
            continue

        if fdr_col:
            work[fdr_col] = pd.to_numeric(work[fdr_col], errors="coerce").fillna(1.0)
            work = work.sort_values(fdr_col).head(20)
        else:
            work = work.sort_values(count_col, ascending=False).head(20)

        work = work.iloc[::-1]  # Top hit at top of horizontal plot
        terms = [str(t)[:65] + ("..." if len(str(t)) > 65 else "") for t in work[term_col]]
        counts = work[count_col].values

        color_vals = work[fe_col].values if fe_col else (-np.log10(np.clip(work[fdr_col].values, 1e-300, 1.0)) if fdr_col else counts)
        color_label = "Fold Enrichment" if fe_col else ("-log10(FDR)" if fdr_col else "Gene Count")

        stem = f.stem.replace("_results", "")
        fig_h = max(4.2, 0.42 * len(work) + 1.8)

        # --- Barplot (prevents giant square when len == 1) ---
        fig, ax = plt.subplots(figsize=(9.5, fig_h))
        norm = mpl.colors.Normalize(vmin=np.min(color_vals) * 0.95, vmax=max(np.max(color_vals), np.min(color_vals) + 1e-6))
        cmap = plt.get_cmap("plasma")
        bar_colors = cmap(norm(color_vals))

        y_pos = np.arange(len(terms))
        ax.barh(y_pos, counts, height=0.62, color=bar_colors, edgecolor="black", linewidth=1.2)
        ax.set_yticks(y_pos)
        ax.set_yticklabels(terms, fontsize=13, fontweight="bold")
        if len(terms) == 1:
            ax.set_ylim(-1.0, 1.0)
        ax.set_xlabel("Number of Genes")
        ax.set_title(stem.replace("_", " "))

        sm = mpl.cm.ScalarMappable(cmap=cmap, norm=norm)
        sm.set_array([])
        cbar = fig.colorbar(sm, ax=ax, fraction=0.035, pad=0.03)
        cbar.set_label(color_label, fontsize=13, fontweight="bold")
        cbar.outline.set_edgecolor("black")
        cbar.outline.set_linewidth(1.2)
        style_axes(ax)
        save_pub_fig(fig, out_dir / f"{stem}_barplot")

        # --- Dotplot ---
        fig, ax = plt.subplots(figsize=(9.5, fig_h))
        x_vals = work[fe_col].values if fe_col else counts
        x_lbl = "Fold Enrichment" if fe_col else "Number of Genes"
        dot_sizes = np.clip(counts, 1, None) * 22 + 80
        sc = ax.scatter(
            x_vals, y_pos, s=dot_sizes, c=color_vals, cmap="plasma",
            edgecolors="black", linewidths=1.3, zorder=3
        )
        ax.set_yticks(y_pos)
        ax.set_yticklabels(terms, fontsize=13, fontweight="bold")
        if len(terms) == 1:
            ax.set_ylim(-1.0, 1.0)
        ax.set_xlabel(x_lbl)
        ax.set_title(stem.replace("_", " "))
        ax.grid(axis="x", linestyle="--", alpha=0.5, zorder=1)
        cbar = fig.colorbar(sc, ax=ax, fraction=0.035, pad=0.03)
        cbar.set_label(color_label, fontsize=13, fontweight="bold")
        cbar.outline.set_edgecolor("black")
        cbar.outline.set_linewidth(1.2)
        style_axes(ax)
        save_pub_fig(fig, out_dir / f"{stem}_dotplot")

    print(f"[OK] Saved GO & KEGG enrichment plots to {out_dir}")


# ==============================================================================
# MAIN
# ==============================================================================
def main() -> None:
    base_dir = Path(".").resolve()
    out_root = base_dir / "Publication_Figures_300DPI"
    out_root.mkdir(parents=True, exist_ok=True)
    print(f"[INFO] Reading from: {base_dir}")
    print(f"[INFO] Writing ONLY to new folder: {out_root}")

    log_cpm = run_pca_pcoa(base_dir / "transcript_count_matrix.csv", out_root / "01_PCA_PCoA")
    dge_results = process_dge_tables(base_dir / "01_Differential_Expression", out_root)
    make_venn_diagrams(dge_results, out_root / "04_Venn_Diagrams")
    make_heatmaps(dge_results, log_cpm, out_root / "05_Heatmaps", top_n=30)
    make_enrichment_plots(base_dir / "Enrichment", out_root / "06_Enrichment")

    print("\n[DONE] All 300 DPI TIFF & JPEG figures generated in:", out_root)


if __name__ == "__main__":
    main()

