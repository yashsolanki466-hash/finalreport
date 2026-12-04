const fs = require('fs');

let content = fs.readFileSync('src/components/FileManager.tsx', 'utf-8');

// Container
content = content.replace(
  /className="w-full h-full flex flex-col p-6 bg-transparent  border border-\[\#141414\]\/20"/,
  'className="w-full h-full flex flex-col border border-[#141414] p-8"'
);

// Header
content = content.replace(
  /<h2 className="text-lg font-bold text-\[\#141414\]">/,
  '<h2 className="text-2xl font-bold italic text-[#141414] tracking-tight">'
);
content = content.replace(
  /<p className="text-sm text-\[\#888\] mt-1">/,
  '<p className="font-sans text-[11px] uppercase tracking-widest text-[#888] mt-2">'
);

// Button
content = content.replace(
  /className="flex items-center gap-2 px-4 py-2 bg-transparent text-\[\#141414\] hover:bg-\[\#141414\]\/10  text-sm font-medium transition-colors"/,
  'className="flex items-center gap-2 bg-[#141414] text-[#F5F2ED] px-6 py-2 font-sans text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"'
);

// Table Border
content = content.replace(
  /className="flex-1 overflow-auto  border border-\[\#141414\]\/20"/,
  'className="flex-1 overflow-auto border-t border-[#141414] mt-6"'
);
content = content.replace(
  /<thead className="bg-transparent sticky top-0">/,
  '<thead className="sticky top-0 bg-[#F5F2ED]">'
);

// Table headers
content = content.replace(
  /className="px-4 py-3 font-semibold text-\[\#555\] border-b border-\[\#141414\]\/20/g,
  'className="px-4 py-4 font-sans text-[10px] uppercase tracking-widest text-[#888] border-b border-[#141414]'
);

// Table body
content = content.replace(
  /className="divide-y divide-\[\#141414\]\/10"/,
  'className="divide-y divide-[#141414]"'
);
content = content.replace(
  /className="hover:bg-\[\#141414\]\/5\/50 transition-colors"/g,
  'className="hover:bg-[#141414]/5 transition-colors"'
);

// Table Text
content = content.replace(
  /className="px-4 py-3 font-medium text-\[\#141414\]"/g,
  'className="px-4 py-3 font-bold text-[#141414]"'
);
content = content.replace(
  /className="px-4 py-3 text-\[\#888\]"/g,
  'className="px-4 py-3 font-sans text-xs text-[#555]"'
);

// Badges
content = content.replace(
  /<span className={`inline-flex items-center px-2 py-1  text-xs font-semibold \${/g,
  '<span className={`inline-flex items-center px-2 py-1 font-sans text-[10px] uppercase tracking-widest font-bold border ${'
);
content = content.replace(
  /file.type === 'PDF' \? 'bg-\[\#141414\]\/5 text-\[\#141414\]' :/g,
  "file.type === 'PDF' ? 'border-[#141414] text-[#141414]' :"
);
content = content.replace(
  /file.type === 'DOCX' \? 'bg-\[\#141414\]\/5 text-\[\#141414\]' :/g,
  "file.type === 'DOCX' ? 'border-[#141414]/50 text-[#141414]' :"
);
content = content.replace(
  /'bg-\[\#141414\]\/5 text-\[\#141414\]'/g,
  "'border-[#141414]/20 text-[#555]'"
);

// Actions
content = content.replace(
  /className="p-1.5 text-\[\#888\] hover:text-\[\#141414\] hover:bg-\[\#141414\]\/5  transition-colors"/g,
  'className="p-1.5 text-[#555] hover:text-[#141414] transition-colors"'
);

fs.writeFileSync('src/components/FileManager.tsx', content, 'utf-8');
