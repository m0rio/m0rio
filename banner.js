// プロフィールの看板。人がボードの図を指し、隣でロボットが働く。
document.getElementById('s').setAttribute('aria-label', 'Morio。人がボードに描いた図を指して伝え、隣でロボットが動いている。');
const z = Zukai.create(document.getElementById('s'), { width: 1200, height: 360 }), C = z.C;
const G = 292;

z.heading(84, 164, 'Morio', { size: 96 });
z.T(88, 232, 'Software Engineer', { size: 27 });
z.T(88, 272, 'Yokohama', { size: 22, fill: C.grey });

z.ground(590, 1120, G);
z.board(746, 70, 260, 170);
z.figure(668, G, { s: 1.35, pose: 'point' });
z.robot(1062, G, { s: 1.7 });
