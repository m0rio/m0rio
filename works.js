// 作品の札。3枚とも「前 → 後」の同じ構図で描く。どの札を描くかは、HTML の data-work で決まる。
const s = document.getElementById('s'), z = Zukai.create(s, { width: 400, height: 340 }), C = z.C;
const G = 206;

const works = {
  ohako: ['ohako', '散らばったレシピを、1冊に', () => {
    z.doc(40, 58, 48, 60, { lines: 3 });
    z.phone(130, 158, { s: 0.8 });
    z.doc(48, 142, 48, 60, { lines: 3 });
    z.book(292, G, { s: 1.35 });
  }],
  zukai: ['Zukai', '文章を、図に', () => {
    z.doc(58, 70, 92, 132, { lines: 7 });
    z.board(222, 82, 142, 120);
  }],
  'manga-mod': ['manga-mod', 'Claude Code の動きを、漫画に', () => {
    z.robot(100, G, { s: 1.15 });
    // 漫画のページ。斜めに割った3コマと、当たりの瞬間の絵
    const x = 226, y = 58, w = 134, h = 146, line = { strokeWidth: 2.5, roughness: 0.8 };
    z.PG([[x, y], [x + w, y], [x + w, y + 46], [x, y + 66]], z.solid(C.raised, line));
    z.PG([[x, y + 76], [x + 58, y + 68], [x + 48, y + h], [x, y + h]], z.solid(C.ink, line));
    z.PG([[x + 68, y + 66], [x + w, y + 56], [x + w, y + h], [x + 58, y + h]], z.solid(C.raised, line));
    const star = (cx, cy, r, n) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? r * 0.5 : r; return [cx + q * Math.cos(a), cy + q * Math.sin(a)]; });
    z.PG(star(x + 98, y + 104, 30, 9), z.solid(C.gold, { strokeWidth: 2, roughness: 0.6 }));
    for (let i = 0; i < 5; i++) z.L(x + 10, y + 12 + i * 10, x + 52 - i * 3, y + 12 + i * 8, { strokeWidth: 1.6 });
    z.robot(x + 88, y + 50, { s: 0.42 });
  }],
};

const [name, line, draw] = works[document.body.dataset.work];
s.setAttribute('aria-label', `${name}。${line}。`);
z.R(12, 12, 376, 316, { strokeWidth: 1.5 });
z.ground(36, 364, G);
draw();
z.arrow([[166, 134], [208, 134]], { strokeWidth: 4 });
z.heading(200, 252, name, { size: 34, anchor: 'middle' });
z.T(200, 294, line, { size: 22, anchor: 'middle' });
