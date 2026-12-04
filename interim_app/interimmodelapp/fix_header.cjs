const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace the outer container
content = content.replace(
  /className="h-screen w-full flex flex-col font-sans text-\[\#141414\] bg-\[\#F5F2ED\] overflow-hidden"/,
  'className="h-screen w-full flex flex-col font-serif text-[#141414] bg-[#F5F2ED] overflow-hidden p-6 md:p-10"'
);

// Replace the header
content = content.replace(
  /<header className="h-16 bg-transparent border-b border-\[\#141414\]\/20 shrink-0 z-30 flex items-center justify-between px-8 ">/,
  '<header className="flex justify-between items-baseline border-b-2 border-[#141414] pb-4 mb-8 shrink-0 z-30">'
);

// Replace the logo
content = content.replace(
  /<div className="flex items-center gap-3 font-serif text-xl font-bold tracking-\[-0.04em\] text-\[\#141414\]">/,
  '<div className="flex items-center gap-3 font-serif text-3xl font-black tracking-[-0.04em] text-[#141414] uppercase">'
);

// Navigation links styling (which was a flex container)
content = content.replace(
  /<nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto px-4 h-full">/,
  '<nav className="hidden lg:flex items-center gap-8 overflow-x-auto font-sans text-[10px] uppercase tracking-[0.2em] font-semibold">'
);

// Link items
content = content.replace(
  /"flex items-center gap-2 px-3.5 py-2  text-sm font-medium transition-all",/g,
  '"flex items-center gap-2 hover:opacity-70 transition-opacity",'
);

// Make active links just have a bottom border or bold instead of background
content = content.replace(
  /isActive \? "bg-\[\#141414\]\/5 text-\[\#141414\] " : "text-\[\#888\] hover:text-\[\#141414\] hover:bg-\[\#141414\]\/5"/g,
  'isActive ? "text-[#141414] border-b border-[#141414] pb-1" : "text-[#555] hover:text-[#141414]"'
);

// Project ID badge
content = content.replace(
  /className="text-xs font-semibold text-\[\#888\] bg-\[\#141414\]\/10 px-3 py-1.5 -full border border-\[\#141414\]\/20"/,
  'className="font-sans text-[10px] uppercase tracking-widest"'
);

// Main Content Area padding
content = content.replace(
  /<main className="flex-1 overflow-y-auto relative pb-24 px-8 md:px-12 py-8 scroll-smooth">/,
  '<main className="flex-1 overflow-y-auto relative pb-24 scroll-smooth">'
);

// Make the footer have the editorial aesthetic
content = content.replace(
  /<footer className="h-16 bg-transparent border-t border-\[\#141414\]\/20 shrink-0 flex items-center justify-between px-8 z-30">/,
  '<footer className="mt-8 flex justify-between items-center text-[10px] font-sans uppercase tracking-[0.4em] opacity-40 shrink-0 border-t border-[#141414] pt-8">'
);

// Edit Next/Prev buttons in footer
content = content.replace(
  /className="flex items-center gap-2 text-sm font-medium text-\[\#888\] hover:text-\[\#141414\] px-4 py-2  hover:bg-\[\#141414\]\/5 transition-colors"/g,
  'className="flex items-center gap-2 hover:text-[#141414] transition-colors"'
);
content = content.replace(
  /className="flex items-center gap-2 text-sm font-medium text-\[\#F5F2ED\] bg-\[\#141414\] hover:bg-\[\#141414\] px-5 py-2.5  transition-colors "/g,
  'className="flex items-center gap-2 bg-[#141414] text-[#F5F2ED] px-6 py-2 font-sans text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"'
);

// "Workspace" / "Project Initialization" Header Title
content = content.replace(
  /<p className="text-sm font-semibold text-\[\#141414\] uppercase tracking-\[0.3em\] mb-2">/,
  '<p className="font-sans uppercase text-[11px] tracking-[0.3em] text-[#888] mb-4">'
);
content = content.replace(
  /<h1 className="text-3xl font-serif text-\[\#141414\]">/,
  '<h1 className="text-4xl md:text-5xl leading-tight tracking-[-0.04em] font-bold mb-6 italic text-[#141414]">'
);

// Replace backgrounds of cards (make them transparent and rely on borders)
content = content.replace(/bg-transparent   border/g, 'bg-transparent border');
content = content.replace(/border border-\[\#141414\]\/20/g, 'border border-[#141414]');
content = content.replace(/border-2 border-\[\#141414\]/g, 'border border-[#141414]');
content = content.replace(/bg-\[\#141414\]\/5/g, 'bg-transparent');


fs.writeFileSync('src/App.tsx', content, 'utf-8');
