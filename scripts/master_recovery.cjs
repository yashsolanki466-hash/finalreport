const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('=== STARTING RECOVERY PROCESS ===');

// 1. Recover templates/report_interim.ejs
const interimPath = 'templates/report_interim.ejs';
if (fs.existsSync(interimPath)) {
  let c = fs.readFileSync(interimPath, 'utf-8');
  c = c.replace(
    /<div style="font-size: 14px; color: var\(--primary-color\); font-weight: 700; text-align: center;"><%= client_org %><\/div>\s*<div style="font-size: 14px; color: var\(--text-main\); font-weight: 600; margin-top: 2px; text-align: center; letter-spacing: 0\.05em;">India<\/div>/,
    `<div style="font-size: 14px; color: var(--primary-color); font-weight: 700; text-align: center;"><%= (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org)) ? client_org : 'INDIA' %></div>`
  );
  fs.writeFileSync(interimPath, c, 'utf-8');
  console.log('✓ Restored templates/report_interim.ejs');
}

// 2. Recover templates/report_interim_creative.ejs
const interimCreativePath = 'templates/report_interim_creative.ejs';
if (fs.existsSync(interimCreativePath)) {
  let c = fs.readFileSync(interimCreativePath, 'utf-8');
  c = c.replace(
    /<div style="font-size: 13px; color: var\(--primary-color\); font-weight: 700; max-width: 400px; margin: 0 auto;"><%= client_org %><\/div>\s*<div style="font-size: 12px; color: var\(--text-muted\); font-weight: 700; margin-top: 4px; letter-spacing: 0\.05em;">India<\/div>/,
    `<div style="font-size: 13px; color: var(--primary-color); font-weight: 700; max-width: 400px; margin: 0 auto;"><%= (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org)) ? client_org : 'INDIA' %></div>\n                <% if (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org) && client_org.toUpperCase() !== 'INDIA') { %><div style="font-size: 12px; color: var(--text-muted); font-weight: 700; margin-top: 4px; letter-spacing: 0.05em;">India</div><% } %>`
  );
  fs.writeFileSync(interimCreativePath, c, 'utf-8');
  console.log('✓ Restored templates/report_interim_creative.ejs');
}

// 3. Recover templates/report_comprehensive.ejs
const compPath = 'templates/report_comprehensive.ejs';
if (fs.existsSync(compPath)) {
  let c = fs.readFileSync(compPath, 'utf-8');
  c = c.replace(
    /<div style="font-size: 16px; color: var\(--primary-color\); font-weight: bold; margin-top: 4px;">\s*<%= client_org %>\s*<\/div>/g,
    `<div style="font-size: 16px; color: var(--primary-color); font-weight: bold; margin-top: 4px;">\n                    <%= (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org)) ? client_org : 'INDIA' %>\n                </div>`
  );
  fs.writeFileSync(compPath, c, 'utf-8');
  console.log('✓ Restored templates/report_comprehensive.ejs');
}

// 4. Recover templates/multiqc/sections/16s/10-heatmap.ejs
const mqHeatmapPath = 'templates/multiqc/sections/16s/10-heatmap.ejs';
if (fs.existsSync(mqHeatmapPath)) {
  let c = fs.readFileSync(mqHeatmapPath, 'utf-8');
  c = c.replace(/: '3000'}/g, ": '10000'}");
  c = c.replace(/caption:\s*'Figure 4:\s*Feature\/OTU heatmap representation\s*\(minimum \${.*?}\s*sequence cutoff\)'/, "caption: 'Figure 4: Feature/OTU heatmap representation'");
  fs.writeFileSync(mqHeatmapPath, c, 'utf-8');
  console.log('✓ Restored templates/multiqc/sections/16s/10-heatmap.ejs');
}

// 5. Recover templates/report_16s.ejs
console.log('Recovering templates/report_16s.ejs...');
require('../scratch/fix_16s_sections.cjs');
require('../scratch/apply_report16s_fixes.cjs');

let r16s = fs.readFileSync('templates/report_16s.ejs', 'utf-8');

// Ensure INDIA guard on cover
if (!r16s.includes('soil|rhizosphere|susceptible|variety')) {
  r16s = r16s.replace(
    /<%= client_org \|\| 'INDIA' %>/,
    `<%= (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org)) ? client_org : 'INDIA' %>`
  );
  if (!r16s.includes('soil|rhizosphere|susceptible|variety')) {
    r16s = r16s.replace(
      /<%= client_org %>/,
      `<%= (typeof client_org !== 'undefined' && client_org && !/soil|rhizosphere|susceptible|variety/i.test(client_org)) ? client_org : 'INDIA' %>`
    );
  }
}

// Ensure Figure 3 caption doesn't have minimum sequence cutoff
r16s = r16s.replace(
  /<p class="caption">Figure <%= figNum\+\+ %>: OTU\/feature heatmap \(minimum <%= typeof metagenome_heatmap_cutoff !== 'undefined' && metagenome_heatmap_cutoff \? metagenome_heatmap_cutoff : '\d+' %> sequence\)<\/p>/,
  '<p class="caption">Figure <%= figNum++ %>: OTU/feature heatmap</p>'
);

// Ensure default cutoff is 10000
r16s = r16s.replace(/: '3000' %>/, ": '10000' %>");

fs.writeFileSync('templates/report_16s.ejs', r16s, 'utf-8');
console.log('✓ Restored templates/report_16s.ejs');

// 6. Generate templates/report_its.ejs
console.log('Regenerating templates/report_its.ejs...');
require('./create_report_its.cjs');
console.log('✓ Regenerated templates/report_its.ejs');

// 7. Verify templates/report_its.ejs exists and has valid content
if (fs.existsSync('templates/report_its.ejs')) {
  const stat = fs.statSync('templates/report_its.ejs');
  console.log(`✓ Verified templates/report_its.ejs (${stat.size} bytes)`);
} else {
  console.error('FAILED to create templates/report_its.ejs');
  process.exit(1);
}

console.log('=== RECOVERY COMPLETED SUCCESSFULLY ===');

