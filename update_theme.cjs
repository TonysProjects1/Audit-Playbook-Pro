const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx') && f !== 'Dashboard.tsx' && f !== 'EntraIdPlaybook.tsx');

const replacements = [
  // Backgrounds
  { from: /bg-white/g, to: 'bg-slate-900' },
  { from: /bg-slate-50/g, to: 'bg-slate-950' },
  
  // Borders
  { from: /border-slate-200/g, to: 'border-slate-800' },
  
  // Text colors
  { from: /text-slate-900/g, to: 'text-slate-100' },
  { from: /text-slate-800/g, to: 'text-slate-300' },
  { from: /text-slate-700/g, to: 'text-slate-400' },
  { from: /text-slate-600/g, to: 'text-slate-400' },
  
  // Rounded corners
  { from: /rounded-xl/g, to: 'rounded-sm' },
  { from: /rounded-lg/g, to: 'rounded-sm' },
  { from: /rounded-md/g, to: 'rounded-sm' },
  { from: /rounded-full/g, to: 'rounded-sm' },
  
  // Specific color accents
  { from: /text-blue-600/g, to: 'text-cyan-400' },
  { from: /bg-blue-100/g, to: 'bg-cyan-500/10' },
  { from: /text-indigo-600/g, to: 'text-cyan-400' },
  { from: /hover:text-indigo-800/g, to: 'hover:text-cyan-300' },
  { from: /bg-indigo-100/g, to: 'bg-cyan-500/10' },
  
  { from: /text-emerald-600/g, to: 'text-emerald-400' },
  { from: /bg-emerald-100/g, to: 'bg-emerald-500/10' },
  
  { from: /text-rose-600/g, to: 'text-rose-400' },
  { from: /text-rose-800/g, to: 'text-rose-400' },
  { from: /text-rose-900/g, to: 'text-rose-300' },
  { from: /bg-rose-50/g, to: 'bg-rose-500/10' },
  { from: /border-rose-100/g, to: 'border-rose-500/30' },
  
  { from: /text-amber-600/g, to: 'text-amber-400' },
  { from: /bg-amber-100/g, to: 'bg-amber-500/10' },
  
  { from: /text-purple-600/g, to: 'text-fuchsia-400' },
  { from: /bg-purple-100/g, to: 'bg-fuchsia-500/10' },
  
  // Code blocks
  { from: /bg-slate-900 rounded-sm text-xs font-mono text-emerald-400/g, to: 'bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner' },
  { from: /bg-slate-900 rounded-lg text-xs font-mono text-emerald-400/g, to: 'bg-black border border-slate-800 rounded-sm text-xs font-mono text-emerald-400 shadow-inner' },
];

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  replacements.forEach(({from, to}) => {
    content = content.replace(from, to);
  });
  
  // Add font-mono to h1, h2, h3
  content = content.replace(/<h1 className="([^"]*)">/g, (match, p1) => {
    if (!p1.includes('font-mono')) return `<h1 className="${p1} font-mono">`;
    return match;
  });
  content = content.replace(/<h2 className="([^"]*)">/g, (match, p1) => {
    if (!p1.includes('font-mono')) return `<h2 className="${p1} font-mono">`;
    return match;
  });
  content = content.replace(/<h3 className="([^"]*)">/g, (match, p1) => {
    if (!p1.includes('font-mono')) return `<h3 className="${p1} font-mono">`;
    return match;
  });
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated ${file}`);
});
