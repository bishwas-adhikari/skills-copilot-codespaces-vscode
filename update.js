const fs = require('fs');
const path = require('path');

const dir = 'c:\\neww gg\\flexwork';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

const replacements = {
  '⚙️': '<i data-lucide="settings" style="width: 20px; height: 20px;"></i>',
  '🌙': '<i data-lucide="moon" style="width: 16px; height: 16px;"></i>',
  '🔍': '<i data-lucide="search" style="width: 24px; height: 24px;"></i>',
  '🛡️': '<i data-lucide="shield-check" style="width: 24px; height: 24px;"></i>',
  '💳': '<i data-lucide="credit-card" style="width: 24px; height: 24px;"></i>',
  '🚀': '<i data-lucide="rocket" style="width: 20px; height: 20px;"></i>',
  '🎓': '<i data-lucide="graduation-cap" style="width: 20px; height: 20px;"></i>',
  '💼': '<i data-lucide="briefcase" style="width: 20px; height: 20px;"></i>',
  '👤': '<i data-lucide="user" style="width: 20px; height: 20px;"></i>',
};

files.forEach(f => {
  const filepath = path.join(dir, f);
  let content = fs.readFileSync(filepath, 'utf8');
  for (const [emoji, icon] of Object.entries(replacements)) {
    content = content.replace(new RegExp(emoji, 'g'), icon);
  }
  if (!content.includes('unpkg.com/lucide@latest')) {
    content = content.replace('</body>', '    <script src="https://unpkg.com/lucide@latest"></script>\n    <script>if(window.lucide) lucide.createIcons();</script>\n</body>');
  }
  fs.writeFileSync(filepath, content, 'utf8');
});
console.log("Processed HTML files");

const mainJsPath = path.join(dir, 'js', 'main.js');
let mainJs = fs.readFileSync(mainJsPath, 'utf8');
mainJs = mainJs.replace("if(themeIcon) themeIcon.textContent = '☀️';", "if(themeIcon) themeIcon.innerHTML = '<i data-lucide=\"sun\" style=\"width: 16px; height: 16px;\"></i>';\n            if(window.lucide) lucide.createIcons();");
mainJs = mainJs.replace("if(themeIcon) themeIcon.textContent = '🌙';", "if(themeIcon) themeIcon.innerHTML = '<i data-lucide=\"moon\" style=\"width: 16px; height: 16px;\"></i>';\n            if(window.lucide) lucide.createIcons();");

// Revert back to light mode default, since we are making light mode beautiful
mainJs = mainJs.replace("isDarkMode = true;\n        applyTheme();\n    }", "isDarkMode = false;\n        applyTheme();\n    }");
fs.writeFileSync(mainJsPath, mainJs, 'utf8');
console.log("Updated main.js");

const cssPath = path.join(dir, 'css', 'style.css');
let css = fs.readFileSync(cssPath, 'utf8');
css = css.replace('--h-bg: 0;', '--h-bg: 210;');
css = css.replace('--s-bg: 0%;', '--s-bg: 20%;');
css = css.replace('--l-bg: 100%;', '--l-bg: 98%;');
fs.writeFileSync(cssPath, css, 'utf8');
console.log("Updated style.css");
