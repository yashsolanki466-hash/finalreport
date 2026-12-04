const fs = require('fs');
const path = require('path');

function replaceFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');

  // Backgrounds
  content = content.replace(/bg-white/g, 'bg-transparent');
  content = content.replace(/bg-\[\#FAFAFA\]/g, 'bg-[#F5F2ED]');
  content = content.replace(/bg-slate-50\b/g, 'bg-[#141414]/5');
  content = content.replace(/bg-slate-100\b/g, 'bg-[#141414]/10');
  content = content.replace(/bg-slate-900\b/g, 'bg-[#141414]');
  content = content.replace(/bg-slate-800\b/g, 'bg-[#141414]');
  
  // Indigo (Primary/Accent)
  content = content.replace(/bg-indigo-50\b/g, 'bg-[#141414]/5');
  content = content.replace(/bg-indigo-100\b/g, 'bg-[#141414]/10');
  content = content.replace(/bg-indigo-600\b/g, 'bg-[#141414]');
  content = content.replace(/bg-indigo-700\b/g, 'bg-[#141414]');
  content = content.replace(/text-indigo-600\b/g, 'text-[#141414]');
  content = content.replace(/text-indigo-700\b/g, 'text-[#141414]');
  content = content.replace(/text-indigo-900\b/g, 'text-[#141414]');
  content = content.replace(/border-indigo-100\b/g, 'border-[#141414]/20');
  content = content.replace(/border-indigo-200\b/g, 'border-[#141414]/30');
  content = content.replace(/border-indigo-300\b/g, 'border-[#141414]/40');
  content = content.replace(/border-indigo-400\b/g, 'border-[#141414]/50');
  content = content.replace(/border-indigo-500\b/g, 'border-[#141414]');
  content = content.replace(/ring-indigo-500/g, 'ring-[#141414]');

  // Text colors
  content = content.replace(/text-slate-900\b/g, 'text-[#141414]');
  content = content.replace(/text-slate-800\b/g, 'text-[#141414]');
  content = content.replace(/text-slate-700\b/g, 'text-[#555]');
  content = content.replace(/text-slate-600\b/g, 'text-[#555]');
  content = content.replace(/text-slate-500\b/g, 'text-[#888]');
  content = content.replace(/text-slate-400\b/g, 'text-[#888]');
  content = content.replace(/text-white\b/g, 'text-[#F5F2ED]');
  content = content.replace(/bg-emerald-50\b/g, 'bg-[#141414]/5');
  content = content.replace(/text-emerald-800\b/g, 'text-[#141414]');
  content = content.replace(/text-emerald-600\b/g, 'text-[#555]');
  content = content.replace(/text-emerald-900\b/g, 'text-[#141414]');
  content = content.replace(/border-emerald-100\b/g, 'border-[#141414]/10');
  content = content.replace(/border-emerald-200\b/g, 'border-[#141414]/20');
  content = content.replace(/border-emerald-300\b/g, 'border-[#141414]/30');

  // Borders
  content = content.replace(/border-slate-100\b/g, 'border-[#141414]/10');
  content = content.replace(/border-slate-200\b/g, 'border-[#141414]/20');
  content = content.replace(/border-slate-300\b/g, 'border-[#141414]/30');
  content = content.replace(/border-transparent\b/g, 'border-transparent');
  content = content.replace(/border-t border-slate-200/g, 'border-t border-[#141414]/20');
  content = content.replace(/border-b border-slate-200/g, 'border-b border-[#141414]/20');

  // Specific classes
  content = content.replace(/rounded-xl/g, ''); // Editorial theme typically uses sharp edges or minimal rounding.
  content = content.replace(/rounded-2xl/g, '');
  content = content.replace(/rounded-lg/g, '');
  content = content.replace(/rounded-md/g, '');
  content = content.replace(/rounded-full/g, 'rounded-full'); // Except for circles if needed, but let's just leave rounded-full
  // wait, don't replace rounded-full, just do the others.
  content = content.replace(/rounded\b/g, '');
  content = content.replace(/shadow-sm/g, ''); // Minimalist flat design
  content = content.replace(/shadow-inner/g, '');
  content = content.replace(/shadow-\[.*?\]/g, '');
  
  // Typography updates
  // For small headers that were "uppercase tracking-wide", we can use tracking-widest or specific tracking
  content = content.replace(/tracking-wide(st)?/g, 'tracking-[0.3em]');
  content = content.replace(/tracking-tight(er)?/g, 'tracking-[-0.04em]');
  
  // Spacing
  content = content.replace(/p-8/g, 'p-10');
  content = content.replace(/px-6/g, 'px-8');

  fs.writeFileSync(filePath, content, 'utf-8');
}

replaceFile('src/App.tsx');
replaceFile('src/components/FileManager.tsx');
