const fs = require('fs');
const files = fs.readdirSync('docs/reviews').filter(f => f.endsWith('.md') && f !== 'index.md');
console.log('Total review files:', files.length);
let bad = 0;
files.forEach(f => {
  const content = fs.readFileSync('docs/reviews/' + f, 'utf8');
  const m = content.match(/description:\s*"([^"]+)"/);
  if (m) {
    const len = m[1].length;
    if (len < 150 || len > 160) {
      console.log('BAD:', f, len, m[1]);
      bad++;
    }
  } else {
    console.log('NO DESC:', f);
    bad++;
  }
});
console.log('Done checking review files. Bad count:', bad);
