const fs = require('fs');
const path = require('path');

const brands = ['gsy', 'feimao', 'muguang', 'weifeng', 'xingdaomeng', 'ermao', 'wuyou', 'weitu', 'yuzhou', 'u1s1', 'lingmao', 'jilian', 'guangnian', 'yifan', 'sogo', 'kexin', 'sujie', 'quanqiu'];

for (const b of brands) {
  const file = path.join(__dirname, '../docs/reviews', b + '.md');
  if (fs.existsSync(file)) {
    const c = fs.readFileSync(file, 'utf8');
    const hasImg = c.includes('/images/speedtest/') || c.includes('.png') || c.includes('.jpg');
    console.log(`${b.padEnd(12)}: has image in markdown? ${hasImg}`);
  } else {
    console.log(`${b.padEnd(12)}: FILE MISSING`);
  }
}
