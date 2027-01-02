// Turun, Boss! 联机滑车：8 秒集合，一起出发。出发前可以聊天，比赛中不行。聊天只放在内存里，不存档。
// Downhill cart race: riders gather for a few seconds, then start together. Chat is open before a ride only; messages live in memory and are never saved.
const { WebSocketServer } = require('ws');
module.exports = function luge({ cleanName, takeIp, BLOCK }) {
  const WAIT = +process.env.LUGE_WAIT || 12000, COUNT = 3000, LIMIT = 130000, MAX = 8, CONN_MAX = 300, LEN = [1234, 1434, 1584];
  const wss = new WebSocketServer({ noServer: true, maxPayload: 640 }), heats = [], all = new Set(), best = [0, 1, 2].map(() => [null, null, null]), VMAX = [36, 46, 57];
  // 每人一票选速度，票多的赢，平手选快的
  const speed = h => { const v = [0, 0, 0]; for (const p of h.p) v[p.sp]++; let b = 0; for (let i = 1; i < 3; i++) if (v[i] >= v[b]) b = i; return b; }, pickSp = v => v === 0 || v === 2 ? v : 1;
  let id = 1, dirty = true;
  const raw = (p, s) => { if (p.ws.readyState === 1 && p.ws.bufferedAmount < 65536) p.ws.send(s); };
  const send = (p, m) => raw(p, JSON.stringify(m)), cast = (h, m) => { const t = JSON.stringify(m); for (const p of h.p) raw(p, t); };
  const leave = p => { const h = p.h; if (!h) return; p.h = null; h.p.delete(p); if (!h.p.size) heats.splice(heats.indexOf(h), 1); };
  const lobby = h => { const sp = speed(h); cast(h, { t: 'lobby', tr: h.tr, sp, ms: Math.max(0, h.at - Date.now()), p: [...h.p].map(p => [p.id, p.n, p.sp]), best: best[h.tr][sp] }); };
  const riding = p => !!(p.h && p.h.go && !p.f), chat = require('./chat-server')({ BLOCK, cleanName, all, busy: riding, raw });
  const r1 = v => Math.round(v * 10) / 10;
  wss.on('connection', (ws, req) => {
    const free = all.size < CONN_MAX && takeIp(req); if (!free) return ws.close(1013, 'full');
    const p = { ws, id: id++, n: '', h: null, msgs: 0, alive: true, s: 0, x: 0, v: 0, y: 0, f: 0, sp: 1 }; all.add(p); dirty = true; chat.hello(p);
    ws.on('pong', () => p.alive = true); ws.on('error', () => {}); ws.on('close', () => { const h = p.h; leave(p); all.delete(p); dirty = true; free(); if (h && h.p.size && !h.go) lobby(h); });
    ws.on('message', d => {
      if (++p.msgs > 25) return ws.close(1008, 'slow down');
      let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
      if (m.t === 'in') {
        p.n = cleanName(m.n); p.sp = pickSp(m.sp); leave(p);
        const tr = m.tr === 1 || m.tr === 2 ? m.tr : 0;   // 大家自己选山坡
        let h = heats.find(h => h.tr === tr && !h.go && h.p.size < MAX && h.at - Date.now() > 800);
        if (!h) heats.push(h = { tr, at: Date.now() + WAIT, go: 0, seed: 1 + Math.floor(Math.random() * 1e6), p: new Set() });
        p.s = p.x = p.v = p.y = p.f = 0; h.p.add(p); p.h = h; send(p, { t: 'me', id: p.id, n: p.n }); lobby(h);
      } else if (m.t === 'c') chat.say(p, m, !p.h);
      else if (m.t === 'sp') { if (p.h && !p.h.go) { p.sp = pickSp(m.sp); lobby(p.h); } }
      else if (m.t === 'out') { const h = p.h; leave(p); if (h && h.p.size && !h.go) lobby(h); }
      else if (m.t === 's' && p.h && p.h.go && !p.f) {
        const el = (Date.now() - p.h.go) / 1000, n = (v, a, b) => Math.max(a, Math.min(b, +v || 0)); if (el < 0) return;
        // 不能倒退，也不能比最快速度还快
        p.s = Math.max(p.s, n(m.s, 0, Math.min(LEN[p.h.tr] + 80, el * (VMAX[p.h.sp] + 1) + 20))); p.x = n(m.x, -5, 5); p.v = n(m.v, 0, 57); p.y = n(m.y, 0, 9);
        if (p.s >= LEN[p.h.tr]) { p.f = Math.round(el * 100) / 100; const B = best[p.h.tr], q = p.h.sp; if (!B[q] || p.f < B[q][1]) B[q] = [p.n, p.f]; cast(p.h, { t: 'fin', id: p.id, f: p.f, best: B[q] }); }
      }
    });
  });
  setInterval(() => {
    const now = Date.now();
    for (const h of [...heats]) {
      if (!h.go) { if (now >= h.at) { h.go = now + COUNT; h.sp = speed(h); cast(h, { t: 'go', sp: h.sp, tr: h.tr, seed: h.seed, p: [...h.p].map(p => [p.id, p.n]) }); } continue; }
      if (now > h.go + LIMIT) { for (const p of [...h.p]) leave(p); continue; }
      if (h.p.size > 1 && now > h.go) cast(h, { t: 'p', p: [...h.p].map(p => [p.id, r1(p.s), r1(p.x), r1(p.v), r1(p.y)]) });
    }
  }, 120);
  let was = '';
  setInterval(() => { for (const p of all) p.msgs = 0; let r = 0; for (const p of all) if (riding(p)) r++; const q = [[0, 0], [0, 0], [0, 0]]; for (const h of heats) for (const p of h.p) if (!h.go) q[h.tr][0]++; else if (!p.f) q[h.tr][1]++; const s = JSON.stringify({ t: 'on', n: all.size, r, q }); if (dirty || s !== was) { dirty = false; was = s; for (const p of all) raw(p, s); } }, 1000);
  setInterval(() => { for (const p of all) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; p.ws.ping(); } }, 25000);
  return wss;
};
