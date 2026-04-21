import * as fs from 'fs';
import * as path from 'path';

const dir = path.join(process.cwd(), 'src/pages');
const files = fs.readdirSync(dir).filter(f => f.endsWith('Playbook.tsx'));

files.forEach(file => {
  let content = fs.readFileSync(path.join(dir, file), 'utf8');

  // Skip if already using PlaybookTemplate
  if (content.includes('import { PlaybookTemplate }')) {
    return;
  }

  // Regex to match the component up to the end of the overview grid
  const headerRegex = /<h1[^>]*>([^<]+)<\/h1>\s*<\/div>\s*<p[^>]*>([\s\S]*?)<\/p>\s*<\/div>/;

  const match = headerRegex.exec(content);
  
  if (match) {
    const title = match[1].trim();
    const description = match[2].trim();

    // Default values if grid doesn't exist
    let complexity = "Medium / High";
    let focus = "Access Control / IAM";
    let tools = "API querying";

    const gridRegex = /<div className="grid grid-cols-1 md:grid-cols-3 gap-4">\s*<div[^>]*>[\s\S]*?<span[^>]*>([^<]+)<\/span>\s*<\/div>\s*<\/div>\s*<div[^>]*>[\s\S]*?<div[^>]*>([^<]+)<\/div>\s*<\/div>\s*<div[^>]*>[\s\S]*?<div[^>]*>([^<]+)<\/div>\s*<\/div>\s*<\/div>/;
    const gridMatch = gridRegex.exec(content);
    if (gridMatch) {
      complexity = gridMatch[1].trim();
      focus = gridMatch[2].trim();
      tools = gridMatch[3].trim();
      content = content.replace(gridMatch[0], ""); // Remove grid
    }

    // Replace header div
    content = content.replace(/<div className="space-y-8 pb-12">\s*<div(?:>| className)[^]*?<\/div>\s*<\/div>\s*<\/div>/, `<PlaybookTemplate
      title="${title}"
      description="${description}"
      icon={IconComponent}
      complexity="${complexity}"
      tools="${tools}"
      focus="${focus}"
    >`);

    // Handle the case where the wrapper is just <div className="space-y-8 pb-12">\s*<div>\s*<div ...
    content = content.replace(/<div className="space-y-8 pb-12">\s*<div>\s*<div className="flex items-center gap-3 mb-2">[\s\S]*?<\/p>\s*<\/div>/, `<PlaybookTemplate
      title="${title}"
      description="${description}"
      icon={IconComponent}
      complexity="${complexity}"
      tools="${tools}"
      focus="${focus}"
    >`);

    // Find the icon used in the header
    const iconRegex = /<([a-zA-Z0-9]+)\s+className="h-8 w-8[^"]*"/;
    const iconMatch = iconRegex.exec(content);
    const icon = iconMatch ? iconMatch[1] : 'Info';
    content = content.replace('IconComponent', icon);

    // Replace ending div
    content = content.replace(/<\/div>\s*\)\s*;\s*}/, `</PlaybookTemplate>\n  );\n}`);

    // Add import
    content = `import { PlaybookTemplate } from '../components/PlaybookTemplate';\n` + content;
    
    fs.writeFileSync(path.join(dir, file), content, 'utf8');
    console.log(`Updated ${file}`);
  } else {
    console.log(`Could not match header for ${file}`);
  }
});
