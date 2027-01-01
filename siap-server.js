// Siap, Boss! 联机比赛：2 分钟一回合，各盖各的楼，比谁高。不能聊天。
// Race mode for Siap, Boss!: everyone builds in the same 2-minute round. Names and scores only, no chat.
const { WebSocketServer } = require('ws');
module.exports = function siap({ cleanName, takeIp }) {
  const ROUND = +process.env.SIAP_ROUND || 120000, REST = +process.env.SIAP_REST || 12000, MAX = 12, CONN_MAX = 400;
  const MODS = ['wide', 'wind', 'fast', 'night', 'jelly', 'nephew'];
  const wss = new WebSocketServer({ noServer: true, maxPayload: 512 }), sites = [], all = new Set();
  let id = 1, rec = null;
  const raw = (p, s) => { if (p.ws.readyState === 1 && p.ws.bufferedAmount < 65536) p.ws.send(s); };
  const send = (p, m) => raw(p, JSON.stringify(m));
  const cast = (s, m) => { const t = JSON.stringify(m); for (const p of s.p) raw(p, t); };
  const reset = p => { p.f = p.b = p.c = p.m = 0; p.tw = []; p.t0 = Date.now(); };
  const leave = p => { const s = p.site; if (!s) return; p.site = null; s.p.delete(p); if (!s.p.size) sites.splice(sites.indexOf(s), 1); };
  const order = s => [...s.p].sort((a, b) => b.b - a.b || b.m - a.m);
  // tower = last 12 floors as [room, offset, room, offset...]; only whole numbers in range get through
  const tower = (b, f) => { if (!Array.isArray(b) || b.length > 24 || b.length % 2) return []; const o = [];
    for (let i = 0; i < b.length; i += 2) { const k = b[i], x = b[i + 1]; if (!Number.isInteger(k) || k < 0 || k > 19 || k % 10 > 8 || !Number.isFinite(x)) return []; o.push(k, Math.max(-900, Math.min(900, Math.round(x)))); }
    return f ? o.slice(-2 * f) : []; };
  const show = p => JSON.stringify({ t: 'tw', id: p.id, f: p.f, b: p.tw });
  const state = s => ({ t: 'site', no: s.no, ph: s.ph, ms: Math.max(0, s.until - Date.now()), rec, p: order(s).map(p => [p.id, p.n, p.f, p.b, p.c]) });

  wss.on('connection', (ws, req) => {
    const free = all.size < CONN_MAX && takeIp(req);
    if (!free) return ws.close(1013, 'full');
    const p = { ws, id: id++, n: '', site: null, msgs: 0, alive: true, vo: 0 }; reset(p); all.add(p);
    ws.on('pong', () => p.alive = true); ws.on('error', () => {});
    ws.on('close', () => { leave(p); all.delete(p); free(); });
    ws.on('message', d => {
      if (++p.msgs > 15) return ws.close(1008, 'slow down');
      let m; try { m = JSON.parse(d); } catch { return; }
      if (!m || typeof m !== 'object') return;
      if (m.t === 'in') {
        p.n = cleanName(m.n); if (p.site) return;
        let s = sites.find(s => s.p.size < MAX);
        if (!s) { let no = 1; while (sites.some(q => q.no === no)) no++; sites.push(s = { no, ph: 'play', until: Date.now() + ROUND, p: new Set() }); }
        reset(p); s.p.add(p); p.site = s; send(p, { t: 'me', id: p.id, n: p.n }); send(p, state(s)); for (const q of s.p) if (q !== p && q.f) raw(p, show(q));
      } else if (m.t === 'out') leave(p);
      else if (m.t === 's' && p.site && p.site.ph === 'play') {
        const cap = Math.floor((Date.now() - p.t0) / 1000 * 1.6) + 2, n = (v, hi) => Math.max(0, Math.min(hi, Math.floor(+v) || 0));
        const pf = n(m.f, cap); p.c = n(m.c, 400); p.m = n(m.m, 1e9); if (pf > p.b) p.b = pf;
        const old = show(p); p.f = pf; p.tw = tower(m.b, p.f); const now = show(p);
        if (now !== old) for (const q of p.site.p) if (q !== p) raw(q, now);
        if (!rec || p.b > rec[1]) rec = [p.n, p.b];
      } else if (m.t === 'vo' && p.site && p.site.ph === 'play' && Date.now() - p.vo > 5000) {
        p.vo = Date.now(); const q = order(p.site).find(q => q !== p);   // goes to the tallest rival
        if (q) { send(q, { t: 'hit', n: p.n, m: MODS[Math.floor(Math.random() * MODS.length)] }); send(p, { t: 'sent', n: q.n }); }
      }
    });
  });
  setInterval(() => {
    const now = Date.now();
    for (const s of [...sites]) {
      if (now >= s.until) {
        if (s.ph === 'play') { s.ph = 'rest'; s.until = now + REST; cast(s, { t: 'end', ms: REST, top: order(s).map(p => [p.id, p.n, p.b, p.m]) }); }
        else { s.ph = 'play'; s.until = now + ROUND; for (const p of s.p) reset(p); cast(s, { t: 'go', ms: ROUND }); }
      }
      cast(s, state(s));
    }
  }, 400);
  setInterval(() => { for (const p of all) p.msgs = 0; }, 1000);
  setInterval(() => { for (const p of all) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; p.ws.ping(); } }, 25000);
  return wss;
};
