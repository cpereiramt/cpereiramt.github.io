import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=path=>readFile(new URL('../out/'+path,import.meta.url),'utf8');
const home=await read('index.html');
assert.match(home,/<html[^>]*lang="en"/);
assert.match(home,/Professional experience/);
const jsonLd = home.match(/<script[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/);
assert.ok(jsonLd, 'Missing profile JSON-LD in the homepage export');
const profile = JSON.parse(jsonLd[1]);
assert.equal(profile['@type'], 'ProfilePage');
assert.equal(profile.mainEntity['@type'], 'Person');
assert.equal(profile.mainEntity.name, 'Clayton Pereira');
assert.equal(profile.url, 'https://claytonpereira.com/');
assert.deepEqual(profile.mainEntity.sameAs, [
  'https://www.linkedin.com/in/clayton-pereira-96071797/',
  'https://github.com/cpereiramt'
]);
assert.match(home,/South System \/ PagoNxt/);
assert.match(home,/Math Assistant/);
assert.match(home,/Hub da Web/);
assert.doesNotMatch(home,/Vigilante 8/i);
for(const slug of ['math-assistant','hub-da-web']){
 const html=await read('projects/'+slug+'/index.html');
 assert.match(html,/Engineering decisions/);
 assert.match(html,/Architecture overview/);
 assert.ok(html.includes('https://claytonpereira.com/projects/'+slug+'/'));
}
const hub=await read('projects/hub-da-web/index.html');
assert.match(hub,/Product preview/);
assert.ok((await readFile(new URL('../out/images/projects/hub-da-web-tools.webp',import.meta.url))).length > 0);
const sitemap=await read('sitemap.xml');
assert.ok(sitemap.includes('/projects/math-assistant/')&&sitemap.includes('/projects/hub-da-web/'));
assert.match(await read('robots.txt'),/Sitemap: https:\/\/claytonpereira.com\/sitemap.xml/);
console.log('Static export content and SEO checks passed.');
