// QS 发泄馆 联机服务器
// 玩家之间只会传：名字、在哪个馆、点了几下、第几句预设台词。没有任何自由文字，所以不能聊天。
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');

const SCOLD = ['vo', 'cons', 'client', 'sub', 'team', 'boss', 'qs'];
const HALLS = [...SCOLD, 'smash', 'gym', 'desk', 'arch', 'ccm', 'con', 'eng', 'talk', 'run', 'bar', 'zen'];
const ROOM_MAX = 30, CONN_MAX = 600, IP_MAX = 40, HITS_PER_SEC = 12, LINES = 13;
const BLOCK = ['fuck', 'shit', 'bitch', 'cunt', 'nigg', 'puki', 'babi', 'lancau', 'sohai', 'pukimak', '傻逼', '操你', '妈的', '他妈', '仆街', '婊', '强奸', '习近平'];

const load = f => fs.readFileSync(path.join(__dirname, f));
const zh = load('index.html'), en = load('en.html'), ms = load('ms.html'), siapPage = load('siap.html'), quiz = load('quiz.html'), lugePage = load('luge.html'), zombiPage = load('zombi.html');
const PAGES = { '/': zh, '/index.html': zh, '/en': en, '/en/': en, '/ms': ms, '/ms/': ms, '/siap': siapPage, '/siap/': siapPage, '/quiz': quiz, '/quiz/': quiz, '/luge': lugePage, '/luge/': lugePage, '/zombi': zombiPage, '/zombi/': zombiPage };
const ASSET = {};
for (const f of ['luge.js', 'zombi.js']) { const b = fs.readFileSync(path.join(__dirname, f)); ASSET['/' + f] = { b, z: require('zlib').gzipSync(b, { level: 9 }), type: 'text/javascript; charset=utf-8' }; }
for (const f of ['zmap0.jpg', 'zmap1.jpg', 'zmap2.jpg', 'zmap3.jpg']) ASSET['/' + f] = { b: fs.readFileSync(path.join(__dirname, f)), type: 'image/jpeg' };
for (const f of ['zombi-180.png', 'zombi-192.png', 'zombi-512.png', 'zombi.webmanifest']) ASSET['/' + f] = { b: fs.readFileSync(path.join(__dirname, f)), type: f.endsWith('png') ? 'image/png' : 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/health') { res.writeHead(200, { 'content-type': 'text/plain' }); return res.end('ok'); }
  const as = Object.hasOwn(ASSET, url) && ASSET[url];
  if (as) { const z = as.z && /\bgzip\b/.test(req.headers['accept-encoding'] || ''); res.writeHead(200, { 'content-type': as.type, 'cache-control': as.z ? 'public, max-age=31536000, immutable' : 'public, max-age=86400', 'x-content-type-options': 'nosniff', vary: 'accept-encoding', ...(z && { 'content-encoding': 'gzip' }) }); return res.end(z ? as.z : as.b); }
  const page = Object.hasOwn(PAGES, url) && PAGES[url];
  if (!page) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' });
  res.end(page);
});
const wss = new WebSocketServer({ noServer: true, maxPayload: 256 });

const people = new Map(), rooms = new Map(), ips = new Map();
let nextId = 1, total = 0, team = { q: 0, c: 0 }, lobbyDirty = true;

function cleanName(v) {
  let s = String(v || '').normalize('NFKC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim();
  s = [...s].slice(0, 10).join('');
  const flat = s.toLowerCase().replace(/[ ._-]/g, '');
  // 不准把名字当留言板：长数字（电话）、网址、脏话都换掉
  if (!flat || /\d{5,}/.test(flat) || /www|http|\.(com|my|net|co)/i.test(s) || BLOCK.some(b => flat.includes(b))) return 'QS' + Math.floor(100 + Math.random() * 900);
  return s;
}
const send = (p, m) => { if (p.ws.readyState === 1 && p.ws.bufferedAmount < 65536) p.ws.send(JSON.stringify(m)); };
const cast = (r, m) => { const s = JSON.stringify(m); for (const p of r.p) if (p.ws.readyState === 1 && p.ws.bufferedAmount < 65536) p.ws.send(s); };
const list = r => [...r.p].map(p => [p.id, p.name, p.n, p.r]);
const need = r => Math.round(42 * (1 + .7 * (r.p.size - 1)));   // 人越多，对方气势越厚

function join(p, hall) {
  leave(p);
  let no = 1, r;
  while ((r = rooms.get(hall + no)) && r.p.size >= ROOM_MAX) no++;
  if (!r) rooms.set(hall + no, r = { hall, no, p: new Set(), hp: 1, ev: new Map(), rest: 0 });
  p.n = 0; p.room = r; r.p.add(p); r.dirty = true; lobbyDirty = true;
}
function leave(p) {
  const r = p.room; if (!r) return;
  p.room = null; r.p.delete(p); r.ev.delete(p.id); r.dirty = true; lobbyDirty = true;
  if (!r.p.size) rooms.delete(r.hall + r.no);
}

wss.on('connection', (ws, req) => {
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
  if (people.size >= CONN_MAX || (ips.get(ip) || 0) >= IP_MAX) return ws.close(1013, 'full');
  ips.set(ip, (ips.get(ip) || 0) + 1);
  const p = { ws, id: nextId++, name: '', r: 'q', n: 0, room: null, bank: HITS_PER_SEC, at: Date.now(), msgs: 0, alive: true };
  people.set(p.id, p);
  ws.on('pong', () => p.alive = true);
  ws.on('error', () => {});
  ws.on('close', () => { leave(p); people.delete(p.id); lobbyDirty = true; const c = ips.get(ip) - 1; c > 0 ? ips.set(ip, c) : ips.delete(ip); });
  ws.on('message', raw => {
    if (++p.msgs > 40) return ws.close(1008, 'slow down');
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (!m || typeof m !== 'object') return;
    if (m.t === 'hi') {
      const named = p.name; p.r = m.r === 'c' ? 'c' : 'q'; p.name = cleanName(m.n); send(p, { t: 'me', id: p.id, n: p.name });
      if (!named) send(p, lobby()); lobbyDirty = true; if (p.room) p.room.dirty = true;
    }
    else if (!p.name) return;
    else if (m.t === 'in' && HALLS.includes(m.h)) join(p, m.h);
    else if (m.t === 'out') leave(p);
    else if (m.t === 'hit' && p.room) {
      const now = Date.now(); p.bank = Math.min(HITS_PER_SEC * 2, p.bank + (now - p.at) / 1000 * HITS_PER_SEC); p.at = now;
      const k = Math.min(Math.floor(p.bank), Math.max(0, Math.floor(+m.k) || 0)); if (!k) return;
      p.bank -= k; p.n += k; total += k; team[p.r] += k;
      const r = p.room, l = Number.isInteger(m.l) && m.l >= 0 && m.l < LINES ? m.l : -1, o = r.ev.get(p.id);
      r.ev.set(p.id, [p.id, p.n, l]);
      if (SCOLD.includes(r.hall) && now > r.rest) { r.hp -= k / need(r); if (r.hp <= 0) { r.hp = 0; r.down = true; } }
    }
  });
});

function lobby() { const c = {}; let on = 0; for (const r of rooms.values()) c[r.hall] = (c[r.hall] || 0) + r.p.size; for (const p of people.values()) if (p.name) on++; return { t: 'lobby', on, c, total, tq: team.q, tc: team.c }; }
setInterval(() => {
  const now = Date.now();
  for (const r of rooms.values()) {
    if (r.dirty) { r.dirty = false; cast(r, { t: 'room', h: r.hall, no: r.no, p: list(r), hp: r.hp }); }
    if (r.ev.size) { cast(r, { t: 'tick', e: [...r.ev.values()], hp: r.hp }); r.ev.clear(); }
    if (r.down) { r.down = false; r.rest = now + 2000; r.hp = 1; cast(r, { t: 'down' }); }
  }
}, 120);
let lastTotal = 0;
setInterval(() => { for (const p of people.values()) p.msgs = 0; if (lobbyDirty || total !== lastTotal) { lobbyDirty = false; lastTotal = total; const s = lobby(); for (const p of people.values()) if (p.name && !p.room) send(p, s); } }, 1000);
setInterval(() => { for (const p of people.values()) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; p.ws.ping(); } }, 25000);

// 两个游戏各有自己的连线口
const takeIp = req => { const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim(); if ((ips.get(ip) || 0) >= IP_MAX) return null; ips.set(ip, (ips.get(ip) || 0) + 1); return () => { const c = ips.get(ip) - 1; c > 0 ? ips.set(ip, c) : ips.delete(ip); }; };
const siap = require('./siap-server')({ cleanName, takeIp });
const luge = require('./luge-server')({ cleanName, takeIp, BLOCK });
const zombi = require('./zombi-server')({ cleanName, takeIp, BLOCK });
server.on('upgrade', (req, socket, head) => {
  const w = { '/ws': wss, '/siap-ws': siap, '/luge-ws': luge, '/zombi-ws': zombi }[req.url.split('?')[0]];
  if (!w) return socket.destroy();
  w.handleUpgrade(req, socket, head, ws => w.emit('connection', ws, req));
});
server.listen(process.env.PORT || 3000, () => console.log('QS 发泄馆 已开门 port ' + (process.env.PORT || 3000)));
