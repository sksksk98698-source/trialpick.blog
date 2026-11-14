const fs = require('fs');
const path = require('path');
const https = require('https');

const HOST = 'trialpick.blog';
const KEY = 'a087de0c5e3140afbf7151530480cf1c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

// Read URLs from sitemap.xml
const sitemapPath = path.join(__dirname, '../docs/.vitepress/dist/sitemap.xml');
let urlList = [];

if (fs.existsSync(sitemapPath)) {
  const content = fs.readFileSync(sitemapPath, 'utf8');
  const matches = [...content.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  urlList = [...new Set(matches)];
} else {
  // Fallback core URLs
  urlList = [
    `https://${HOST}/`,
    `https://${HOST}/rankings/`,
    `https://${HOST}/rankings/trial-cheap-2026-10`,
    `https://${HOST}/reviews/`,
    `https://${HOST}/cheap/`,
    `https://${HOST}/trial/`,
    `https://${HOST}/guide/`,
    `https://${HOST}/about/`
  ];
}

console.log(`[IndexNow] Found ${urlList.length} URLs to submit.`);

const payload = JSON.stringify({
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: urlList
});

function postIndexNow(endpointHost) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: endpointHost,
      port: 443,
      path: '/indexnow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        console.log(`[IndexNow -> ${endpointHost}] Status: ${res.statusCode} ${res.statusMessage}`);
        if (data) console.log(`Response: ${data}`);
        resolve({ host: endpointHost, status: res.statusCode });
      });
    });

    req.on('error', (err) => {
      console.error(`[IndexNow -> ${endpointHost}] Request error:`, err.message);
      resolve({ host: endpointHost, error: err.message });
    });

    req.write(payload);
    req.end();
  });
}

(async () => {
  console.log(`[IndexNow] Submitting to api.indexnow.org and www.bing.com...`);
  await postIndexNow('api.indexnow.org');
  await postIndexNow('www.bing.com');
  console.log('[IndexNow] Submission completed.');
})();
