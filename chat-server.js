// 两个游戏共用的大厅聊天：只在游戏外面开放，讯息只放在内存里，不存档
// Shared lobby chat: open outside a game only; messages live in memory and are never saved.
module.exports = function chat({ BLOCK, cleanName, all, busy, raw }) {
  const KEEP = 15 * 60000; let log = [];
  const MORE = ['bodoh', 'kimak', 'pantat', 'sial', 'dick', 'porn', 'sex', 'rape', 'kill yourself', 'killyourself', 'asshole', 'bastard', 'cibai', 'chibai', 'kanina', 'lanjiao', 'keling', 'chink', 'faggot', 'slut', 'whore', '妓', '贱人', '去死', '自杀', '操你', '屌', '鸡巴', '约炮', '裸'];
  // 链接、电话、账号、粗话都不准；回传 null = 挡下，'' = 空白
  const clean = v => {
    let s = String(v || '').normalize('NFKC').replace(/[\p{C}]/gu, '').replace(/\s+/g, ' ').trim(); s = [...s].slice(0, 80).join('').replace(/(.)\1{5,}/gu, '$1$1$1$1');
    const low = s.toLowerCase(), flat = low.replace(/[^\p{L}\p{N}]/gu, ''), words = low.split(/[^\p{L}\p{N}]+/u);
    if (!flat && !/\p{Extended_Pictographic}/u.test(s)) return '';
    if (/https?|www\.|:\/\/|@|\b[a-z0-9-]+(\.|\s*[\[(]?dot[\])]?\s*)(com|my|net|org|co|io|me|xyz|top|link|app|shop|sg|cn)\b/i.test(s) || /\b(wa\.?me|t\.me|telegram|wechat|whatsapp|discord)\b/i.test(s) || /微信|加我v/i.test(s)) return null;
    if ((s.match(/\d/g) || []).length >= 7) return null;
    if (BLOCK.some(b => flat.includes(b)) || MORE.some(b => /[^a-z ]/.test(b) ? flat.includes(b) : b.includes(' ') ? low.includes(b) : words.includes(b))) return null;
    return s;
  };
  return {
    hello(p) { p.talk = []; raw(p, JSON.stringify({ t: 'hi', id: p.id })); raw(p, JSON.stringify({ t: 'h', l: log.filter(m => Date.now() - m.at < KEEP).map(({ at, ...m }) => m) })); },
    say(p, m, free) {
      if (busy(p)) return;   // 游戏进行中不能聊天
      const now = Date.now(), no = w => raw(p, JSON.stringify({ t: 'no', w })); p.talk = p.talk.filter(a => now - a < 15000);
      if (p.talk.length >= 5 || now - (p.talk.at(-1) || 0) < 1000) return no('slow');
      const s = clean(m.m); if (s === '') return; p.talk.push(now); if (s === null) return no('bad');
      if (free) p.n = cleanName(m.n); const c = { t: 'c', i: p.id, n: p.n, m: s }; log.push({ ...c, at: now }); if (log.length > 30) log.shift();
      const o = JSON.stringify(c); for (const q of all) if (!busy(q)) raw(q, o);
    }
  };
};
