// Turun, Boss! 联机滑车：8 秒集合，一起出发。只传名字、位置、时间，不能聊天。
// Downhill cart race: riders gather for a few seconds, then start together. Names and positions only, no chat.
const { WebSocketServer } = require('ws');
module.exports = function luge({ cleanName, takeIp }) {
  const WAIT = +process.env.LUGE_WAIT || 9000, COUNT = 3000, LIMIT = 130000, MAX = 8, CONN_MAX = 300, LEN = [1234, 1434, 1584];
  const wss = new WebSocketServer({ noServer: true, maxPayload: 128 }), heats = [], all = new Set(), best = [null, null, null];
  let id = 1, next = 0;
  const raw = (p, s) => { if (p.ws.readyState === 1 && p.ws.bufferedAmount < 65536) p.ws.send(s); };
  const send = (p, m) => raw(p, JSON.stringify(m)), cast = (h, m) => { const t = JSON.stringify(m); for (const p of h.p) raw(p, t); };
  const leave = p => { const h = p.h; if (!h) return; p.h = null; h.p.delete(p); if (!h.p.size) heats.splice(heats.indexOf(h), 1); };
  const lobby = h => cast(h, { t: 'lobby', tr: h.tr, ms: Math.max(0, h.at - Date.now()), p: [...h.p].map(p => [p.id, p.n]), best: best[h.tr] });
  const r1 = v => Math.round(v * 10) / 10;
  wss.on('connection', (ws, req) => {
    const free = all.size < CONN_MAX && takeIp(req); if (!free) return ws.close(1013, 'full');
    const p = { ws, id: id++, n: '', h: null, msgs: 0, alive: true, s: 0, x: 0, v: 0, y: 0, f: 0 }; all.add(p);
    ws.on('pong', () => p.alive = true); ws.on('error', () => {}); ws.on('close', () => { const h = p.h; leave(p); all.delete(p); free(); if (h && h.p.size && !h.go) lobby(h); });
    ws.on('message', d => {
      if (++p.msgs > 25) return ws.close(1008, 'slow down');
      let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
      if (m.t === 'in') {
        p.n = cleanName(m.n); leave(p);
        let h = heats.find(h => !h.go && h.p.size < MAX && h.at - Date.now() > 800);
        if (!h) heats.push(h = { tr: next++ % 3, at: Date.now() + WAIT, go: 0, seed: 1 + Math.floor(Math.random() * 1e6), p: new Set() });
        p.s = p.x = p.v = p.y = p.f = 0; h.p.add(p); p.h = h; send(p, { t: 'me', id: p.id, n: p.n }); lobby(h);
      } else if (m.t === 'out') { const h = p.h; leave(p); if (h && h.p.size && !h.go) lobby(h); }
      else if (m.t === 's' && p.h && p.h.go && !p.f) {
        const el = (Date.now() - p.h.go) / 1000, n = (v, a, b) => Math.max(a, Math.min(b, +v || 0)); if (el < 0) return;
        // 不能倒退，也不能比最快速度还快
        p.s = Math.max(p.s, n(m.s, 0, Math.min(LEN[p.h.tr] + 80, el * 37 + 12))); p.x = n(m.x, -5, 5); p.v = n(m.v, 0, 36); p.y = n(m.y, 0, 9);
        if (p.s >= LEN[p.h.tr]) { p.f = Math.round(el * 100) / 100; const b = best[p.h.tr]; if (!b || p.f < b[1]) best[p.h.tr] = [p.n, p.f]; cast(p.h, { t: 'fin', id: p.id, f: p.f, best: best[p.h.tr] }); }
      }
    });
  });
  setInterval(() => {
    const now = Date.now();
    for (const h of [...heats]) {
      if (!h.go) { if (now >= h.at) { h.go = now + COUNT; cast(h, { t: 'go', tr: h.tr, seed: h.seed, p: [...h.p].map(p => [p.id, p.n]) }); } continue; }
      if (now > h.go + LIMIT) { for (const p of [...h.p]) leave(p); continue; }
      if (h.p.size > 1 && now > h.go) cast(h, { t: 'p', p: [...h.p].map(p => [p.id, r1(p.s), r1(p.x), r1(p.v), r1(p.y)]) });
    }
  }, 120);
  setInterval(() => { for (const p of all) p.msgs = 0; }, 1000);
  setInterval(() => { for (const p of all) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; p.ws.ping(); } }, 25000);
  return wss;
};
