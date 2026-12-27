// sitemap.xml 의 쪽 목록은 그대로 두고, 그림과 그림 제목만 쪽에 적힌 값으로 맞춘다.
// 쪽 목록 · 고친 날(lastmod)은 손대지 않는다. 구글 문서: lastmod 는 쪽을 정말 고친 날이어야 한다.
import fs from 'fs';

const HOST = 'https://u.nolcool.com';
const esc = (s) => s.replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fileOf = (p) => [p.slice(1), p.slice(1) + '.html', p.slice(1) + 'index.html', p.slice(1) + '/index.html']
  .find((f) => f && fs.existsSync(f) && fs.statSync(f).isFile());

let n = 0;
const xml = fs.readFileSync('sitemap.xml', 'utf-8').replace(/ *<url>[\s\S]*?<\/url>\n?/g, (block) => {
  const loc = block.match(/<loc>([^<]+)<\/loc>/)[1];
  const file = fileOf(loc.replace(HOST, ''));
  if (!file) { console.log(`쪽 파일 없음, 그대로 둠: ${loc}`); return block; }
  const html = fs.readFileSync(file, 'utf-8');
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
  const img = (html.match(/property="og:image"\s+content="([^"?]+)/) || [])[1];
  if (!title || !img) return block;
  n++;
  const image = `    <image:image>\n      <image:loc>${img}</image:loc>\n      <image:title>${esc(title.trim())}</image:title>\n    </image:image>\n`;
  return block.replace(/ *<image:image>[\s\S]*?<\/image:image>\n/, image);
});
fs.writeFileSync('sitemap.xml', xml);
console.log(`sitemap.xml 그림 ${n}개를 쪽과 맞춤`);
