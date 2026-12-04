const fs = require('fs');

function replaceFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');

  // Colors
  content = content.replace(/bg-\[\#F5F2ED\]/g, 'bg-slate-50');
  content = content.replace(/text-\[\#F5F2ED\]/g, 'text-white');
  content = content.replace(/bg-\[\#141414\]\/5/g, 'bg-slate-100');
  content = content.replace(/bg-\[\#141414\]\/10/g, 'bg-slate-200');
  content = content.replace(/bg-\[\#141414\]/g, 'bg-slate-900');
  
  content = content.replace(/text-\[\#141414\]/g, 'text-slate-900');
  content = content.replace(/text-\[\#555\]/g, 'text-slate-600');
  content = content.replace(/text-\[\#888\]/g, 'text-slate-500');
  
  content = content.replace(/border-\[\#141414\]\/10/g, 'border-slate-100');
  content = content.replace(/border-\[\#141414\]\/20/g, 'border-slate-200');
  content = content.replace(/border-\[\#141414\]\/30/g, 'border-slate-300');
  content = content.replace(/border-\[\#141414\]\/40/g, 'border-slate-400');
  content = content.replace(/border-\[\#141414\]\/50/g, 'border-slate-500');
  content = content.replace(/border-\[\#141414\]/g, 'border-slate-200');

  content = content.replace(/ring-\[\#141414\]\/20/g, 'ring-slate-900/10');
  content = content.replace(/ring-\[\#141414\]/g, 'ring-slate-900');

  // Add rounding back to standard elements
  content = content.replace(/bg-transparent border border-slate-200 overflow-hidden/g, 'bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden');
  content = content.replace(/bg-transparent border border-slate-200 p-10/g, 'bg-white rounded-2xl shadow-sm border border-slate-200 p-8');
  content = content.replace(/bg-transparent border border-slate-200 p-8/g, 'bg-white rounded-2xl shadow-sm border border-slate-200 p-8');
  content = content.replace(/bg-transparent border border-slate-200/g, 'bg-white rounded-xl border border-slate-200 shadow-sm');
  
  // Layout specific
  content = content.replace(/uppercase tracking-\[0.3em\]/g, 'uppercase tracking-wider');
  content = content.replace(/uppercase tracking-widest/g, 'font-medium');
  content = content.replace(/tracking-\[-0.04em\]/g, 'tracking-tight');
  
  // Headers
  content = content.replace(/text-4xl md:text-5xl leading-tight tracking-tight font-bold mb-6 italic text-slate-900/g, 'text-3xl font-serif text-slate-900');
  content = content.replace(/font-serif text-3xl font-black tracking-tight text-slate-900 uppercase/g, 'font-serif text-xl font-bold tracking-tight text-slate-900');
  content = content.replace(/border-b-2 border-slate-200 pb-4 mb-8 shrink-0 z-30/g, 'h-16 border-b border-slate-200 shrink-0 z-30 flex items-center justify-between px-6 bg-white');

  // Main container
  content = content.replace(/bg-slate-50 overflow-hidden p-6 md:p-10/g, 'bg-slate-50 overflow-hidden');

  fs.writeFileSync(filePath, content, 'utf-8');
}

replaceFile('src/App.tsx');
replaceFile('src/components/FileManager.tsx');
