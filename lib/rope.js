// A jumper wire as a small rope: a chain of points with weight, held at both ends.
// The same code runs on the server, so the first drawing already hangs the way it will on screen.
const N = 18;

export function makeRope(anchor, plug) {
  const pts = Array.from({ length: N }, (_, i) => {
    const t = i / (N - 1);
    const x = anchor[0] + (plug[0] - anchor[0]) * t;
    const y = anchor[1] + (plug[1] - anchor[1]) * t + Math.sin(t * Math.PI) * 60;
    return { x, y, px: x, py: y };
  });
  return { anchor, pts };
}

// Move everything one step and return how much the wire is still moving.
export function stepRope(rope, [ex, ey]) {
  const { anchor: [ax, ay], pts } = rope;
  const seg = (Math.hypot(ex - ax, ey - ay) + 190) / (N - 1);
  let energy = 0;
  for (const p of pts) {
    const vx = (p.x - p.px) * 0.9;
    const vy = (p.y - p.py) * 0.9;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy + 0.42;
    energy += Math.abs(vx) + Math.abs(vy);
  }
  for (let k = 0; k < 14; k++) {
    // Ends leave their plugs straight, like real connectors.
    Object.assign(pts[0], { x: ax, y: ay });
    Object.assign(pts[1], { x: ax, y: ay - seg });
    Object.assign(pts[N - 1], { x: ex, y: ey });
    Object.assign(pts[N - 2], { x: ex, y: ey + seg });
    for (let i = 1; i < N - 2; i++) pull(pts[i], pts[i + 1], seg, 0.5);
    for (let i = 0; i < N - 2; i++) pull(pts[i], pts[i + 2], seg * 1.95, 0.22, true);
  }
  return energy;
}

function pull(a, b, want, k, onlyShort) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 0.001;
  if (onlyShort && d > want) return;
  const f = ((d - want) / d) * k;
  a.x += dx * f; a.y += dy * f;
  b.x -= dx * f; b.y -= dy * f;
}

// A smooth curve through the points.
export function ropePath({ pts }) {
  const r = (n) => Math.round(n * 10) / 10;
  let d = `M${r(pts[0].x)} ${r(pts[0].y)}`;
  for (let i = 0; i < N - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(N - 1, i + 2)];
    d += `C${r(p1.x + (p2.x - p0.x) / 6)} ${r(p1.y + (p2.y - p0.y) / 6)} ${r(p2.x - (p3.x - p1.x) / 6)} ${r(p2.y - (p3.y - p1.y) / 6)} ${r(p2.x)} ${r(p2.y)}`;
  }
  return d;
}
