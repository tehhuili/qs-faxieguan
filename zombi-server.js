// Zombi, Boss! 联机塔防：服务器只排队和转发"第几拍谁按了什么"，每台手机自己算。大厅可以聊天，游戏里不行。
// Co-op tower defence: the server only orders and relays button presses by tick; every phone runs the same rules. Chat is in the lobby only.
const { WebSocketServer } = require('ws');
module.exports = function zombi({ cleanName, takeIp, BLOCK }) {
  const MAX = 4, CONN_MAX = 300, TICK = 50, LIFE = 90 * 60000, LOG_MAX = 20000;
  const wss = new WebSocketServer({ noServer: true, maxPayload: 640 }), rooms = [], all = new Set(); let id = 1, dirty = true;
  const raw = (p, s) => { if (p.ws.readyState === 1 && p.ws.bufferedAmount < 1e6) p.ws.send(s); }, send = (p, m) => raw(p, JSON.stringify(m));
  const chat = require('./chat-server')({ BLOCK, cleanName, all, busy: p => !!p.r, raw });
  // 速度投票：票多的赢，平手选慢的；一个人玩就立刻变
  const vote = r => { const v = [0, 0, 0, 0]; for (const p of r.p) v[p.v]++; let b = 1; for (const i of [2, 3]) if (v[i] > v[b]) b = i; r.sp = b; const s = JSON.stringify({ t: 'sp', v: b, c: v.slice(1) }); for (const p of r.p) raw(p, s); };
  const put = (r, pid, c) => { if (r.log.length < LOG_MAX) r.new.push([pid, c]); };
  const leave = p => { const r = p.r; if (!r) return; dirty = true; p.r = null; r.p.delete(p); if (r.p.size) vote(r); put(r, p.id, ['l']); if (!r.p.size) rooms.splice(rooms.indexOf(r), 1); };
  const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const ok = c => Array.isArray(c) && (c[0] === 'b' && c.length === 4 && int(c[1], 0, 14) && int(c[2], 0, 15) && int(c[3], 0, 11) || (c[0] === 'u' || c[0] === 's' || c[0] === 'h') && c.length === 2 && int(c[1], 1, 1e6) || c[0] === 'n' && c.length === 1);
  wss.on('connection', (ws, req) => {
    const free = all.size < CONN_MAX && takeIp(req); if (!free) return ws.close(1013, 'full');
    const p = { ws, id: id++, n: '', r: null, msgs: 0, alive: true }; all.add(p); dirty = true; chat.hello(p);
    ws.on('pong', () => p.alive = true); ws.on('error', () => {}); ws.on('close', () => { leave(p); all.delete(p); dirty = true; free(); });
    ws.on('message', d => {
      if (++p.msgs > 25) return ws.close(1008, 'slow down');
      let m; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return;
      if (m.t === 'in') {
        p.n = cleanName(m.n); leave(p); p.over = false; p.w = 0;
        const map = int(m.map, 0, 3) ? m.map : 0, df = int(m.df, 0, 2) ? m.df : 1; dirty = true;
        let r = rooms.find(r => r.map === map && r.df === df && r.p.size < MAX && !r.done && r.w < 12);
        if (!r) rooms.push(r = { p: new Set(), t0: Date.now(), seed: 1 + Math.floor(Math.random() * 1e9), map, df, log: [], new: [], sent: 0, sp: 1, ac: 0, at: Date.now(), w: 0, done: false });
        // 中途加入：把之前按过的全部给他，他的手机会快速重播到现在
        send(p, { t: 'start', id: p.id, n: p.n, seed: r.seed, map: r.map, df: r.df, log: r.log, tick: r.sent }); r.p.add(p); p.r = r; p.v = r.sp; vote(r); put(r, p.id, ['j', p.n]);
      } else if (m.t === 'out') leave(p);
      else if (m.t === 'say') chat.say(p, m, true);
      else if (m.t === 'sp' && p.r && int(m.v, 1, 3)) { p.v = m.v; vote(p.r); }
      else if (m.t === 'c' && p.r && ok(m.c)) put(p.r, p.id, m.c);
      else if (m.t === 'w' && p.r && int(m.w, 0, 40)) {
        p.w = m.w; if (m.over === 1) p.over = true; const a = [...p.r.p].map(q => q.w || 0).sort((a, b) => a - b); p.r.w = a[a.length >> 1];
        if ([...p.r.p].filter(q => q.over).length * 2 >= p.r.p.size) p.r.done = true;
      }
    });
  });
  setInterval(() => {
    for (const r of [...rooms]) {
      if (Date.now() - r.t0 > LIFE) { for (const p of [...r.p]) { p.r = null; p.ws.close(1000, 'time'); } rooms.splice(rooms.indexOf(r), 1); continue; }
      const t = Date.now(); r.ac += Math.min(2000, t - r.at) / TICK * r.sp; r.at = t; const k = Math.floor(r.ac); if (k <= r.sent) continue; const c = r.new; r.new = []; if (c.length) r.log.push([r.sent, c]);
      const s = JSON.stringify(c.length ? { t: 'k', k, c } : { t: 'k', k }); r.sent = k; for (const p of r.p) raw(p, s);
    }
  }, 100);
  let was = '';   // 每个地区：几个人、几个房间
  setInterval(() => {
    for (const p of all) p.msgs = 0; if (!dirty) return; dirty = false;
    const q = [[0, 0], [0, 0], [0, 0], [0, 0]], l = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]]; let r = 0; for (const a of rooms) { q[a.map][0] += a.p.size; q[a.map][1]++; l[a.map][a.df] += a.p.size; r += a.p.size; }
    const s = JSON.stringify({ t: 'on', n: all.size, r, q, l }); if (s !== was) was = s; for (const p of all) raw(p, s);
  }, 1000);
  setInterval(() => { for (const p of all) { if (!p.alive) { p.ws.terminate(); continue; } p.alive = false; p.ws.ping(); } }, 25000);
  return wss;
};
