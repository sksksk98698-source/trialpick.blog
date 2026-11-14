const fs = require('fs');
const path = require('path');

const csvPath = 'C:/Users/Pro User/Downloads/trialpick.blog_FailingUrls_11_14_2026.csv';
const csv = fs.readFileSync(csvPath, 'utf8');
const urls = csv.split(/\r?\n/).map(l => l.trim().replace(/^"|"$/g, '')).filter(l => l && l !== 'URL');

console.log('=== Checking 39 URLs from Bing FailingUrls CSV in dist HTML files ===');

let passCount = 0;
for (const u of urls) {
  let rel = u.replace('https://trialpick.blog', '');
  if (rel === '' || rel === '/') rel = '/index.html';
  else if (rel.endsWith('/')) rel += 'index.html';
  else rel += '.html';

  const distFile = path.join(__dirname, '../docs/.vitepress/dist', rel);
  if (fs.existsSync(distFile)) {
    const html = fs.readFileSync(distFile, 'utf8');
    const m = html.match(/<meta\s+name="description"\s+content="([^"]*)"/);
    const desc = m ? m[1] : '';
    const len = desc.length;
    const ok = len >= 150 && len <= 160;
    if (ok) passCount++;
    console.log(`[${ok ? 'PASS' : 'FAIL'} - Len: ${len}] ${u}`);
  } else {
    console.log(`[FAIL - NOT FOUND] ${distFile}`);
  }
}

console.log(`\nResult: ${passCount} / ${urls.length} URLs passed the 150-160 character check!`);
