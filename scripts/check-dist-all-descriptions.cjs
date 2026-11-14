const fs = require('fs');
const path = require('path');

function walk(dir) {
  let files = [];
  fs.readdirSync(dir).forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      files = files.concat(walk(full));
    } else if (f.endsWith('.html')) {
      files.push(full);
    }
  });
  return files;
}

const htmlFiles = walk('docs/.vitepress/dist');
console.log(`Total HTML files in dist: ${htmlFiles.length}`);

let passCount = 0;
let failCount = 0;

htmlFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const m = content.match(/<meta\s+name="description"\s+content="([^"]*)"/i) ||
            content.match(/<meta\s+content="([^"]*)"\s+name="description"/i);
  if (m) {
    const desc = m[1];
    const len = desc.length;
    if (len >= 150 && len <= 160) {
      passCount++;
    } else {
      console.log(`[WARN] ${file} -> len: ${len} ("${desc.substring(0, 30)}...")`);
      failCount++;
    }
  } else {
    // 404.html does not have a description
    if (!file.includes('404.html')) {
      console.log(`[NO DESC] ${file}`);
      failCount++;
    }
  }
});

console.log(`Passed: ${passCount}, Failed: ${failCount}`);
