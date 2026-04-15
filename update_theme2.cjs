const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx') && f !== 'Dashboard.tsx' && f !== 'EntraIdPlaybook.tsx');

const replacements = [
  { from: /text-amber-900/g, to: 'text-amber-400' },
  { from: /text-amber-800/g, to: 'text-amber-300' },
  { from: /bg-amber-50/g, to: 'bg-amber-500/10' },
  { from: /border-amber-200/g, to: 'border-amber-500/30' },
  
  { from: /text-orange-600/g, to: 'text-orange-400' },
  
  { from: /group-hover:text-indigo-700/g, to: 'group-hover:text-cyan-300' },
  { from: /hover:text-indigo-900/g, to: 'hover:text-cyan-300' },
  { from: /bg-indigo-50/g, to: 'bg-cyan-500/10' },
  { from: /group-hover:bg-indigo-600/g, to: 'group-hover:bg-cyan-500/20' },
  
  // Also fix the h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center in WindowsPlaybook to match EntraIdPlaybook
  { from: /h-8 w-8 rounded-sm bg-emerald-500\/10 flex items-center justify-center"/g, to: 'h-8 w-8 rounded-sm bg-emerald-500/10 flex items-center justify-center border border-emerald-500/30"' },
  
  // Also fix the p-2 bg-emerald-500/10 rounded-sm text-emerald-400 to have border
  { from: /p-2 bg-emerald-500\/10 rounded-sm text-emerald-400"/g, to: 'p-2 bg-emerald-500/10 rounded-sm text-emerald-400 border border-emerald-500/30"' },
  
  // Also fix the p-2 bg-cyan-500/10 rounded-sm text-cyan-400 to have border
  { from: /p-2 bg-cyan-500\/10 rounded-sm text-cyan-400"/g, to: 'p-2 bg-cyan-500/10 rounded-sm text-cyan-400 border border-cyan-500/30"' },
];

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  replacements.forEach(({from, to}) => {
    content = content.replace(from, to);
  });
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated ${file}`);
});
