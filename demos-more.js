// More demos in the format described in demos.js. The first field names the word that the demo belongs to.
const W = 320, H = 180, GROUND = 140, TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const out = (t) => 1 - (1 - clamp(t)) ** 3;
/** Repeatable "random" number from 0 to 1. */
const noise = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
/** Two noises added, so that values gather around 0. */
const bell = (i) => noise(i) + noise(i + 50) + noise(i + 100) - 1.5;
const poly = (k, pts, fill) => { k.g.fillStyle = fill; k.g.beginPath(); pts.forEach(([x, y], i) => (i ? k.g.lineTo(x, y) : k.g.moveTo(x, y))); k.g.closePath(); k.g.fill(); };
const spaced = (k, word, x, y, size, gap) => { [...word].forEach((ch, i) => { k.text(ch, x, y, k.c.ink, size, "left", 700); x += k.g.measureText(ch).width + (typeof gap === "function" ? gap(i) : gap); }); return x; };
const figure = (k, x, y, s, phase, fill) => { const w = Math.sin(phase) * 7, limb = (a1, b1, a2, b2, c) => k.line([[x + a1 * s, y + b1 * s], [x + a2 * s, y + b2 * s]], c, 3 * s);
  // The far arm and leg are paler, so that left and right steps differ.
  limb(0, -10, -w, 0, k.c.mute); limb(0, -21, w, -11, k.c.mute); k.circ(x, y - 30 * s, 6 * s, fill); limb(0, -24, 0, -10, fill); limb(0, -10, w, 0, fill); limb(0, -21, -w, -11, fill); };

export const MORE = {
  anticipation: { of: "Anticipation", dur: 1900, task: "How long may the body prepare before the button feels slow?", p: [["ms", "Preparation", 0, 500, 20, 0, "ms"]], draw(k, t, p) {
    const q = t - 400, c = q > 0 && q < p.ms ? Math.sin(clamp(q / p.ms) * Math.PI * 0.6) : 0, d = q - p.ms, y = d > 0 ? Math.max(0, 0.42 * d - 0.0007 * d * d) : 0, h = 42 * (1 - 0.4 * c), w = 28 * (1 + 0.3 * c);
    k.floor(); k.rect(160 - w / 2, GROUND - h - y, w, h, k.c.blue, 5); if (q > 0 && q < 600) k.text("button pressed", 160, 28, k.c.red, 13, "center", 600);
  } },
  follow: { of: "Follow-through", dur: 2400, task: "Go from a stiff scarf to a soft one. When does it get silly?", p: [["a", "Softness", 0, 1, 0.05, 0.6, ""]], draw(k, t, p) {
    const x = lerp(50, 190, clamp(t / 700)), q = t - 700, a = p.a * (q < 0 ? -1.2 : -1.2 * Math.cos(q * 0.011) * Math.exp(-q / 380)), pts = [[x, 92]];
    for (let i = 1; i < 7; i++) { const b = a * (0.4 + i / 6); pts.push([pts[i - 1][0] + Math.sin(b) * 8, pts[i - 1][1] + Math.cos(b) * 8]); }
    k.floor(); k.rect(x - 12, 90, 24, 50, k.c.blue, 5); k.circ(x, 78, 11, k.c.blue); k.line(pts, k.c.red, 6);
  } },
  accel: { of: "Acceleration curve", dur: 2000, task: "Set a start for a heavy tank, then one for a quick hero.", p: [["ms", "Time to full speed", 0, 1200, 50, 600, "ms"]], draw(k, t, p) {
    const s = (m) => (m < p.ms ? (m * m) / (2 * p.ms) : m - p.ms / 2), q = Math.max(0, t - 200), X = 60 + (p.ms / 1200) * 120;
    k.text("speed", 24, 22, k.c.mute, 11); k.line([[60, 74], [290, 74]], k.c.line); k.line([[60, 74], [X, 26], [290, 26]], k.c.blue, 3);
    k.line([[20, 108], [300, 108]], k.c.line); k.circ(24 + q * 0.145, 108, 9, k.c.mute); k.text("full speed at once", 24, 128, k.c.mute, 11);
    k.line([[20, 150], [300, 150]], k.c.line); k.circ(24 + s(q) * 0.145, 150, 9, k.c.blue);
  } },
  lookahead: { of: "Look-ahead camera", dur: 2500, task: "Shift the picture until you have a full second to react.", p: [["a", "Shift", 0, 40, 2, 0, "%"]], draw(k, t, p) {
    const x = 160 - p.a * 3.2; k.floor(); for (let i = 0; i < 5; i++) { const o = i * 150 - ((t * 0.12) % 150); k.rect(o, 112, 16, 28, k.c.red, 3); }
    k.rect(x - 10, 100, 20, 40, k.c.blue, 5); k.line([[x + 14, 70], [314, 70]], k.c.mute, 1.5, [4, 4]); k.text(`You see ${((W - x) / 200).toFixed(1)} s of the way`, 160, 40, k.c.ink, 13, "center", 600);
  } },
  slowmo: { of: "Slow motion", dur: 3200, task: "Which speed lets you see the pieces without getting bored?", p: [["s", "Speed after the break", 10, 100, 5, 100, "%"]], draw(k, t, p) {
    const hit = 600, q = Math.max(0, t - hit) * (p.s / 100); k.floor();
    if (t < hit) k.circ(160, 20 + (106 * (t / hit) ** 2), 14, k.c.blue); else for (let i = 0; i < 12; i++) { const vx = (noise(i) - 0.5) * 0.3, vy = 0.12 + noise(i + 20) * 0.2, y = vy * q - 0.0004 * q * q; k.rect(157 + vx * q, 130 - Math.max(-6, y), 7, 7, k.c.blue, 1); }
  } },
  vignette: { of: "Vignette", dur: 0, task: "Find the strength that guides the eye but is not noticed.", p: [["s", "Strength", 0, 100, 5, 60, "%"]], draw(k, t, p) {
    k.rect(0, 0, W, H, k.c.soft); k.rect(0, 120, W, 60, k.c.line); k.circ(250, 45, 16, k.c.red); k.rect(140, 80, 40, 60, k.c.blue, 6); [[30, 96], [70, 104], [230, 100], [280, 92]].forEach(([x, y]) => k.rect(x, y, 14, 40, k.c.mute, 3));
    const g = k.g.createRadialGradient(160, 90, 40, 160, 90, 190); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${p.s / 100})`); k.rect(0, 0, W, H, g);
  } },
  fog: { of: "Fog", dur: 0, task: "Hide the last towers, but keep the first two clear.", p: [["d", "Visible distance", 30, 300, 10, 300, "m"]], draw(k, t, p) {
    k.rect(0, 0, W, H, k.c.card); for (let i = 7; i >= 0; i--) { const m = 20 + i * 35, s = 1 / (1 + i * 0.32), h = 120 * s; k.alpha(1 - m / p.d, () => { k.rect(160 - 130 * s - 14 * s, 150 - h - i * 4, 28 * s, h, k.c.ink, 2); k.rect(160 + 130 * s - 14 * s, 150 - h - i * 4, 28 * s, h, k.c.ink, 2); }); } k.text("8 pairs of towers", 160, 172, k.c.mute, 11, "center");
  } },
  dither: { of: "Dithering", dur: 0, task: "With how many shades do both sides start to look alike?", p: [["n", "Shades", 2, 8, 1, 2, ""]], draw(k, t, p) {
    const M = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], n = p.n - 1;
    for (let y = 0; y < 35; y++) for (let x = 0; x < 34; x++) { const v = (y / 34) * n, cell = (px, l) => k.alpha(l / n, () => k.rect(px, 14 + y * 4, 4, 4, k.c.blue)); cell(16 + x * 4, Math.round(v)); cell(168 + x * 4, Math.min(n, Math.floor(v + (M[(y % 4) * 4 + (x % 4)] + 0.5) / 16))); }
    k.text("nearest shade", 84, 171, k.c.mute, 11, "center"); k.text("mixed dots", 236, 171, k.c.mute, 11, "center");
  } },
  sprite: { of: "Sprite sheet", dur: 12000, task: "How many pictures a second make a walk?", p: [["f", "Pictures per second", 1, 24, 1, 4, ""]], draw(k, t, p) {
    const n = Math.floor((t / 1000) * p.f) % 8; for (let i = 0; i < 8; i++) { const x = 16 + (i % 4) * 40, y = 26 + Math.floor(i / 4) * 64; k.box(x, y, 38, 60, i === n ? k.c.red : k.c.line, 0, i === n ? 2.5 : 1); figure(k, x + 19, y + 54, 1.1, (i / 8) * TAU, k.c.ink); }
    figure(k, 245, 142, 2.6, (n / 8) * TAU, k.c.blue); k.text("one image file", 95, 170, k.c.mute, 11, "center");
  } },
  kerning: { of: "Kerning", dur: 0, task: "Move only the first gap until all gaps look equal.", p: [["g", "Gap between W and A", -20, 20, 1, 12, "px"]], draw(k, t, p) {
    spaced(k, "WAVE", 62, 110, 62, (i) => (i === 0 ? p.g - 4 : i === 3 ? 0 : -5)); k.line([[40, 124], [280, 124]], k.c.line, 1);
  } },
  tracking: { of: "Letter spacing", dur: 0, task: "Which value suits the big word, and which the small text?", p: [["g", "Extra room", -3, 14, 0.5, 0, "px"]], draw(k, t, p) {
    spaced(k, "LUXURY", 24, 80, 34, p.g); spaced(k, "small text gets hard to read", 24, 130, 13, p.g / 4);
  } },
  measure: { of: "Line length", dur: 0, task: "Set a width at which the eye easily finds the next row.", p: [["n", "Characters in a row", 20, 130, 5, 130, ""]], draw(k, t, p) {
    const w = p.n * 2.1, x = 160 - w / 2; let cx = x, y = 24; for (let i = 0; i < 90; i++) { const l = 6 + noise(i) * 16; if (cx + l > x + w) { cx = x; y += 8; } if (y > 160) break; k.rect(cx, y, l, 3.5, k.c.mute, 1); cx += l + 4; } k.text(p.n > 85 ? "the way back is long" : p.n < 40 ? "the eye jumps all the time" : "comfortable", 160, 175, p.n > 85 || p.n < 40 ? k.c.red : k.c.blue, 12, "center", 600);
  } },
  hue: { of: "Hue", dur: 0, task: "Go around the wheel. Which colours look brighter, although only the angle changes?", p: [["h", "Angle", 0, 360, 5, 220, "°"]], draw(k, t, p) {
    for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU, b = ((i + 1.2) / 72) * TAU; poly(k, [[90 + Math.cos(a) * 42, 90 + Math.sin(a) * 42], [90 + Math.cos(a) * 66, 90 + Math.sin(a) * 66], [90 + Math.cos(b) * 66, 90 + Math.sin(b) * 66], [90 + Math.cos(b) * 42, 90 + Math.sin(b) * 42]], `hsl(${i * 5} 75% 50%)`); }
    const a = (p.h / 360) * TAU; k.line([[90, 90], [90 + Math.cos(a) * 74, 90 + Math.sin(a) * 74]], k.c.ink, 3); k.rect(190, 40, 100, 100, `hsl(${p.h} 75% 50%)`, 10);
  } },
  saturation: { of: "Saturation", dur: 0, task: "Lower it for the large area only as far as it stays a colour.", p: [["s", "Strength of colour", 0, 100, 5, 100, "%"]], draw(k, t, p) {
    k.rect(20, 20, 280, 100, `hsl(222 ${p.s}% 50%)`, 10); for (let i = 0; i < 11; i++) k.rect(20 + i * 25.6, 135, 24, 20, `hsl(222 ${i * 10}% 50%)`, 3); k.line([[32 + p.s * 2.56, 160], [32 + p.s * 2.56, 172]], k.c.ink, 3);
  } },
  radius: { of: "Border radius", dur: 0, task: "Raise it and compare the inner corners. Which side looks right?", p: [["r", "Outer corner", 0, 44, 2, 28, "px"]], draw(k, t, p) {
    [[24, p.r], [176, Math.max(0, p.r - 14)]].forEach(([x, r], i) => { k.rect(x, 24, 120, 104, k.c.blue, p.r); k.rect(x + 14, 38, 92, 76, k.c.card, r); k.text(i ? "inner one smaller" : "both the same", x + 60, 152, k.c.mute, 12, "center"); });
  } },
  proximity: { of: "Proximity", dur: 0, task: "Move the captions until nobody asks which picture they belong to.", p: [["d", "Move to the picture", 0, 14, 1, 0, "px"]], draw(k, t, p) {
    [0, 1].forEach((i) => { const y = 12 + i * 84; k.rect(110, y, 100, 44, i ? k.c.blue : k.c.red, 5); k.rect(125, y + 44 + 18 - p.d, 70, 6, k.c.ink, 2); });
  } },
  weight: { of: "Font weight", dur: 0, task: "How heavy must the last row be to be found first?", p: [["w", "Thickness", 400, 700, 50, 400, ""]], draw(k, t, p) {
    [["Bread", "48"], ["Butter", "62"], ["Coffee", "179"], ["Together", "289"]].forEach(([a, b], i) => { const w = i === 3 ? p.w : 400, y = 42 + i * 34; k.text(a, 60, y, k.c.ink, 17, "left", w); k.text(b, 260, y, k.c.ink, 17, "right", w); });
  } },
  scale: { of: "Type scale", dur: 0, task: "Find a step where each size is clearly different, but nothing shouts.", p: [["r", "Each step is larger by", 1.05, 1.6, 0.05, 1.1, "x"]], draw(k, t, p) {
    let y = 168; ["Note", "Text", "Section", "Page title"].forEach((s, i) => { const z = 13 * p.r ** i; k.text(s, 30, y, i ? k.c.ink : k.c.mute, z, "left", i > 1 ? 700 : 400); k.text(`${Math.round(z)}`, 296, y, k.c.mute, 11, "right"); y -= z * 1.25 + 8; });
  } },
  arc: { of: "Arc", dur: 1800, task: "Bend the path until the hand looks alive.", p: [["b", "Bend", 0, 90, 5, 0, "px"]], draw(k, t, p) {
    const at = (u) => [lerp(60, 260, u), 130 - Math.sin(u * Math.PI) * p.b], u = clamp((t - 200) / 1000), e = u * u * (3 - 2 * u); for (let i = 0; i <= 12; i++) { const v = i / 12, w = v * v * (3 - 2 * v); k.circ(...at(w), 2.5, k.c.line); } k.line([[160, 172], at(e)], k.c.mute, 5); k.circ(...at(e), 11, k.c.blue);
  } },
  polygons: { of: "Polygon count", dur: 0, task: "How few corners still look round? Think how small it is on screen.", p: [["n", "Corners", 3, 48, 1, 6, ""]], draw(k, t, p) {
    const ring = (x, y, r) => Array.from({ length: p.n }, (_, i) => [x + Math.cos((i / p.n) * TAU) * r, y + Math.sin((i / p.n) * TAU) * r]); poly(k, ring(110, 90, 72), k.c.blue); poly(k, ring(250, 90, 14), k.c.blue); k.text("near", 110, 176, k.c.mute, 11, "center"); k.text("far away", 250, 130, k.c.mute, 11, "center");
  } },
  pivot: { of: "Pivot point", dur: 3000, task: "Move the red dot until this turns like a real door.", p: [["x", "Position", 0, 100, 5, 50, "%"]], draw(k, t, p) {
    const a = (1 - Math.cos((t / 3000) * TAU)) * 0.6, x = 100 + p.x * 1.2; k.rect(60, 86, 40, 8, k.c.mute); k.rect(220, 86, 40, 8, k.c.mute); k.g.save(); k.g.translate(x, 90); k.g.rotate(a); k.rect(100 - x, -4, 120, 8, k.c.blue, 2); k.g.restore(); k.circ(x, 90, 5, k.c.red); k.text("seen from above", 160, 172, k.c.mute, 11, "center");
  } },
  bevel: { of: "Bevel", dur: 0, task: "How much is enough for the edge to catch light?", p: [["b", "Cut edge", 0, 24, 1, 0, "px"]], draw(k, t, p) {
    const b = p.b; poly(k, [[90 + b, 40], [230 - b, 40], [230, 40 + b], [230, 150], [90, 150], [90, 40 + b]], k.c.mute); if (b) { k.line([[90, 40 + b], [90 + b, 40]], k.c.blue, 2 + b / 5); k.line([[230 - b, 40], [230, 40 + b]], k.c.blue, 2 + b / 5); } k.circ(40, 24, 9, k.c.red); k.text("light", 54, 28, k.c.mute, 11);
  } },
  ik: { of: "Inverse kinematics", dur: 0, task: "Move only the foot. The knee finds its own place.", p: [["x", "Foot forward", -50, 60, 5, 30, "px"], ["y", "Step height", 0, 60, 5, 20, "px"]], draw(k, t, p) {
    const hx = 160, hy = 50, L = 52, fx = hx + p.x, fy = GROUND - p.y, d = Math.min(Math.hypot(fx - hx, fy - hy), L * 2 - 0.1), base = Math.atan2(fy - hy, fx - hx), a = base - Math.acos(d / (2 * L)), kx = hx + Math.cos(a) * L, ky = hy + Math.sin(a) * L, ex = hx + Math.cos(base) * d, ey = hy + Math.sin(base) * d;
    k.floor(); if (p.y) k.rect(fx - 18, fy, 44, p.y, k.c.line); k.rect(hx - 14, 10, 28, 42, k.c.blue, 6); k.line([[hx, hy], [kx, ky], [ex, ey]], k.c.ink, 8); k.circ(kx, ky, 6, k.c.mute); k.circ(ex, ey, 6, k.c.red);
  } },
  ducking: { of: "Ducking", dur: 4000, task: "Lower the music until every word is clear, but it does not vanish.", p: [["d", "Music goes down by", 0, 24, 1, 0, "dB"]], draw(k, t, p) {
    const X = (m) => 24 + m * 0.068, lev = (m) => 10 ** ((-p.d * clamp((m - 1100) / 150) * (1 - clamp((m - 2900) / 500))) / 20); for (let i = 0; i < 68; i++) { const m = i * 59, h = (14 + noise(i) * 30) * lev(m); k.rect(X(m), 62 - h / 2, 2.6, h, k.c.blue, 1); if (m > 1200 && m < 2850) { const v = 6 + noise(i + 90) * 34; k.rect(X(m), 130 - v / 2, 2.6, v, k.c.red, 1); } }
    k.text("music", 24, 24, k.c.blue, 12); k.text("voice", 24, 112, k.c.red, 12); k.line([[X(t), 14], [X(t), 160]], k.c.ink, 1.5);
  } },
  tempo: { of: "Tempo", dur: 12000, task: "Tap along. Which number fits a walk, and which a chase?", p: [["b", "Beats per minute", 40, 180, 4, 80, ""]], draw(k, t, p) {
    const b = (t * p.b) / 60000, u = b % 1; k.circ(160, 74, 26 + 18 * (1 - out(u * 1.6)), k.c.blue); for (let i = 0; i < 4; i++) k.circ(115 + i * 30, 148, 8, Math.floor(b) % 4 === i ? k.c.red : k.c.line);
  } },
  compressor: { of: "Compression (audio)", dur: 0, task: "Raise it until the whisper is audible. What happens to the shout?", p: [["r", "Loud parts pressed", 1, 10, 0.5, 1, ":1"]], draw(k, t, p) {
    const f = (v) => (v > 0.2 ? 0.2 * (v / 0.2) ** (1 / p.r) : v), top = f(1); for (let i = 0; i < 66; i++) { const s = i < 22 ? 0.16 : i < 44 ? 0.5 : 1, v = f(s * (0.55 + 0.45 * noise(i))) / top; k.rect(26 + i * 4.1, 80 - v * 60, 2.8, v * 120, k.c.blue, 1); } ["whisper", "talk", "shout"].forEach((s, i) => k.text(s, 70 + i * 90, 165, k.c.mute, 12, "center"));
  } },
  moving: { of: "Moving average", dur: 0, task: "Smooth out the weeks, but still see the drop in time.", p: [["w", "Days averaged", 1, 30, 1, 1, ""]], draw(k, t, p) {
    const v = Array.from({ length: 90 }, (_, i) => (i > 60 ? 45 : 78) + bell(i) * 26 + (i % 7 > 4 ? 18 : 0)), Y = (x) => 160 - x * 1.2, X = (i) => 20 + i * 3.15; v.forEach((x, i) => k.circ(X(i), Y(x), 1.7, k.c.mute)); k.line(v.map((_, i) => { const s = v.slice(Math.max(0, i - p.w + 1), i + 1); return [X(i), Y(s.reduce((a, b) => a + b) / s.length)]; }), k.c.blue, 2.5); k.line([[X(61), 20], [X(61), 165]], k.c.red, 1.5, [4, 4]); k.text("price change", X(61) - 5, 28, k.c.red, 11, "right");
  } },
  deviation: { of: "Standard deviation", dur: 0, task: "The average stays the same. Which bus would you rather take?", p: [["s", "Usual distance from the average", 1, 12, 1, 3, "min"]], draw(k, t, p) {
    const X = (m) => 160 + m * 5.2, f = (m) => Math.exp((-m * m) / (2 * p.s * p.s)), pts = Array.from({ length: 101 }, (_, i) => { const m = (i - 50) * 0.55; return [X(m), 135 - f(m) * 95]; }); poly(k, [[X(-p.s), 135], ...pts.filter(([x]) => x >= X(-p.s) && x <= X(p.s)), [X(p.s), 135]], k.c.soft); k.line(pts, k.c.blue, 3); k.line([[17, 135], [303, 135]], k.c.mute); k.line([[160, 34], [160, 140]], k.c.ink, 1.5, [4, 4]); k.text("10 min late on average", 160, 24, k.c.ink, 12, "center", 600); k.text(`two thirds of the days: ${Math.max(0, 10 - p.s)} to ${10 + p.s} min`, 160, 160, k.c.blue, 12, "center", 600);
  } },
  compound: { of: "Compound interest", dur: 0, task: "Double the percent. Does the result only double?", p: [["r", "A year", 0, 12, 1, 4, "%"]], draw(k, t, p) {
    const f = (y) => (1 + p.r / 100) ** y, top = Math.max(4, f(30)); for (let y = 0; y <= 30; y++) { const s = (v) => (v / top) * 120, x = 26 + y * 8.8, line = 1 + (p.r / 100) * y; k.rect(x, 150 - s(f(y)), 7, s(f(y)), k.c.blue); k.rect(x, 150 - s(line), 7, s(line), k.c.mute); k.rect(x, 150 - s(1), 7, s(1), k.c.line); } k.text(`1,000 becomes ${Math.round(1000 * f(30)).toLocaleString("en")} in 30 years`, 26, 18, k.c.ink, 13, "left", 700); k.text("blue: earned on earlier earnings", 26, 170, k.c.blue, 11);
  } },
  correlation: { of: "Correlation", dur: 0, task: "From which value would you see it without the number?", p: [["c", "How closely they go together", 0, 1, 0.05, 0.3, ""]], draw(k, t, p) {
    k.line([[40, 20], [40, 150], [290, 150]], k.c.mute); for (let i = 0; i < 70; i++) { const a = bell(i), b = bell(i + 300), y = p.c * a + Math.sqrt(1 - p.c * p.c) * b; k.circ(clamp(165 + a * 78, 44, 288), clamp(85 - y * 42, 18, 147), 3, k.c.blue); } k.text("app use", 290, 168, k.c.mute, 11, "right"); k.text("sales", 46, 24, k.c.mute, 11);
  } },
  breakeven: { of: "Break-even point", dur: 0, task: "Find the price at which the cafe earns after 60 cups.", p: [["p", "Price of a cup", 40, 120, 5, 50, "Kč"]], draw(k, t, p) {
    const X = (u) => 40 + u * 1.6, Y = (m) => 150 - m / 90, u = 3000 / (p.p - 20), end = Math.min(160, 11700 / p.p); k.line([[40, 20], [40, 150], [296, 150]], k.c.mute); k.line([[X(0), Y(3000)], [X(160), Y(6200)]], k.c.red, 2.5); k.line([[X(0), Y(0)], [X(end), Y(p.p * end)]], k.c.blue, 2.5); k.circ(X(u), Y(p.p * u), 6, k.c.ink); k.text(`Earns after ${Math.ceil(u)} cups a day`, 160, 14, k.c.ink, 13, "center", 700); k.text("costs", 40, 168, k.c.red, 12, "left", 600); k.text("income", 80, 168, k.c.blue, 12, "left", 600); k.text("cups", 296, 168, k.c.mute, 11, "right");
  } },
  spacing: { of: "Spaced repetition", dur: 0, task: "Add reviews one by one and watch how slowly you forget.", p: [["n", "Reviews", 0, 4, 1, 0, ""]], draw(k, t, p) {
    const at = [1, 4, 11, 27].slice(0, p.n), X = (d) => 36 + d * 6.4, pts = []; let from = 0, s = 2.2; for (let d = 0; d <= 40; d += 0.25) { if (at.includes(d)) { pts.push([X(d), 30]); from = d; s *= 2.4; } pts.push([X(d), 145 - 115 * Math.exp(-(d - from) / s)]); } k.line([[36, 24], [36, 145], [296, 145]], k.c.mute); k.line(pts, k.c.blue, 2.5); at.forEach((d) => k.circ(X(d), 30, 5, k.c.red)); k.text("you remember", 42, 18, k.c.mute, 11); k.text("40 days", 296, 160, k.c.mute, 11, "right"); k.text("the idea, not measured data", 36, 174, k.c.mute, 10);
  } },
  balancer: { of: "Load balancer", dur: 0, task: "How many servers so that none is red, even if one fails?", p: [["n", "Servers", 1, 6, 1, 1, ""]], draw(k, t, p) {
    k.text("24 visitors", 20, 94, k.c.ink, 13, "left", 600); k.circ(120, 90, 9, k.c.ink); const h = Math.min(26, 150 / p.n - 4); for (let i = 0; i < p.n; i++) { const y = 90 + (i - (p.n - 1) / 2) * (150 / p.n), v = Math.floor(24 / p.n) + (i < 24 % p.n ? 1 : 0), bad = v > 8; k.line([[128, 90], [180, y]], k.c.line, 2); k.rect(180, y - h / 2, 100, h, k.c.soft, 4); k.rect(180, y - h / 2, clamp(v / 12) * 100, h, bad ? k.c.red : k.c.blue, 4); k.text(String(v), 288, y + 5, bad ? k.c.red : k.c.ink, 13, "left", 700); }
  } },
  breaker: { of: "Circuit breaker", dur: 0, task: "The other service is down. After how many failures do we stop asking?", p: [["n", "Stop asking after", 1, 12, 1, 12, "errors"]], draw(k, t, p) {
    for (let i = 0; i < 12; i++) { const wait = i < p.n; k.rect(30 + i * 22, wait ? 50 : 126, 14, wait ? 84 : 8, wait ? k.c.red : k.c.blue, 3); } k.line([[24, 134], [296, 134]], k.c.mute); k.text(`Customers waited ${p.n * 3} s in total`, 30, 28, k.c.ink, 13, "left", 700); k.text("red: waited 3 s for nothing, blue: told at once", 30, 160, k.c.mute, 11);
  } },
  bisect: { of: "Bisecting", dur: 0, task: "Raise the number of changes. How little does the work grow?", p: [["e", "Changes (2 to the power)", 3, 10, 1, 5, ""]], draw(k, t, p) {
    const n = 2 ** p.e, bad = Math.floor(n * 0.7); let lo = 0, hi = n, y = 38; while (hi - lo > 1) { k.rect(24, y, 272, 7, k.c.soft, 2); k.rect(24 + (lo / n) * 272, y, Math.max(2, ((hi - lo) / n) * 272), 7, k.c.blue, 2); const m = (lo + hi) / 2; k.line([[24 + (m / n) * 272, y - 2], [24 + (m / n) * 272, y + 9]], k.c.red, 2); if (m <= bad) lo = m; else hi = m; y += 12; } k.text(`${n} changes, ${p.e} tests`, 24, 24, k.c.ink, 14, "left", 700); k.text("red: where we test, blue: still suspected", 24, 172, k.c.mute, 11);
  } },
  deadlock: { of: "Deadlock", dur: 5000, task: "Let both take the files in the same order.", p: [["o", "Same order", 0, 1, 1, 0, ""]], draw(k, t, p) {
    const s = t / 1000, row = (x, name, ev) => { k.text(name, x, 40, k.c.mute, 12); ev.filter((e) => s > e[0]).forEach((e, i) => k.text(e[1], x, 66 + i * 24, e[2] ?? k.c.ink, 12, "left", 600)); };
    row(26, "Job 1", p.o ? [[0.5, "Takes file A"], [1.5, "Takes file B"], [2.4, "Done", k.c.blue]] : [[0.5, "Takes file A"], [1.6, "Waits for B", k.c.red], [3, "Still waits", k.c.red]]); row(178, "Job 2", p.o ? [[1, "Waits for A"], [2.6, "Takes A and B"], [3.5, "Done", k.c.blue]] : [[1, "Takes file B"], [2, "Waits for A", k.c.red], [3, "Still waits", k.c.red]]);
  } },
  shot: { of: "Shot size", dur: 0, task: "Which one shows fear, and which shows that she is alone?", p: [["z", "Closeness", 1, 8, 0.25, 1, "x"]], draw(k, t, p) {
    const z = p.z * 0.75, u = clamp((p.z - 1) / 2), cy = lerp(105, 66, u); k.g.save(); k.g.translate(160, 90); k.g.scale(z, z); k.g.translate(-160, -cy); k.rect(-200, 140, 720, 300, k.c.soft); [[60, 60], [90, 95], [240, 80], [275, 110]].forEach(([x, h]) => k.rect(x, 140 - h, 20, h, k.c.line)); k.rect(150, 80, 20, 34, k.c.blue, 5); k.rect(152, 112, 7, 30, k.c.ink, 2); k.rect(161, 112, 7, 30, k.c.ink, 2); k.circ(160, 68, 11, k.c.red); k.circ(156, 66, 1.4, k.c.card); k.circ(164, 66, 1.4, k.c.card); k.line([[157, 73], [163, 73]], k.c.card, 1.2); k.g.restore();
  } },
  dutch: { of: "Dutch angle", dur: 0, task: "From how many degrees does the corridor feel wrong?", p: [["a", "Lean", 0, 40, 1, 12, "°"]], draw(k, t, p) {
    k.g.save(); k.g.translate(160, 90); k.g.rotate((p.a * Math.PI) / 180); k.g.scale(1.35, 1.35); k.g.translate(-160, -90); k.rect(-60, -60, 440, 300, k.c.soft); poly(k, [[-60, 240], [130, 110], [190, 110], [380, 240]], k.c.line); k.box(130, 60, 60, 50, k.c.mute, 0, 2); [[-60, -60, 130, 60], [380, -60, 190, 60], [-60, 240, 130, 110], [380, 240, 190, 110]].forEach(([a, b, c, d]) => k.line([[a, b], [c, d]], k.c.mute, 2)); k.rect(152, 84, 16, 26, k.c.ink, 3); k.circ(160, 78, 6, k.c.ink); k.g.restore();
  } },
  polling: { of: "Polling", dur: 0, task: "Learn about the payment soon, without asking all the time.", p: [["i", "Ask every", 1, 20, 1, 1, "s"]], draw(k, t, p) {
    const X = (s) => 26 + s * 4.5, ev = 31.5, hit = Math.ceil(ev / p.i) * p.i; k.line([[26, 100], [296, 100]], k.c.line); for (let s = p.i; s <= hit; s += p.i) k.line([[X(s), 100], [X(s), 78]], s === hit ? k.c.blue : k.c.mute, 3); k.circ(X(ev), 100, 5, k.c.red); k.text("money came", X(ev), 122, k.c.red, 11, "center"); k.text(`Asked ${hit / p.i} times, found out ${(hit - ev).toFixed(1)} s late`, 26, 44, k.c.ink, 13, "left", 700); k.text("60 s", 296, 116, k.c.mute, 11, "right");
  } },
  // AI, data, money and office words
  temperature: { of: "Temperature", dur: 0, task: "Raise it until the strange words get a real chance.", p: [["t", "Freedom", 0.1, 2, 0.1, 0.3, ""]], draw(k, t, p) {
    k.text("The cat sleeps on the …", 24, 26, k.c.ink, 14, "left", 700); const w = [["sofa", 4], ["bed", 3.4], ["roof", 2.2], ["piano", 1], ["moon", 0.2]], e = w.map(([, l]) => Math.exp((l - 4) / p.t)), sum = e.reduce((a, b) => a + b); w.forEach(([s], i) => { const v = e[i] / sum, y = 42 + i * 26; k.text(s, 24, y + 13, k.c.ink, 13); k.rect(76, y, Math.max(1, v * 180), 17, i > 2 ? k.c.red : k.c.blue, 3); k.text(`${Math.round(v * 100)}%`, 84 + v * 180, y + 13, k.c.mute, 12); });
  } },
  chunking: { of: "Chunking", dur: 0, task: "Keep the red answer in one piece, but with little other text around it.", p: [["n", "Lines in a piece", 1, 20, 1, 5, ""]], draw(k, t, p) {
    for (let i = 0; i < 20; i++) { const c = Math.floor(i / p.n), y = 10 + i * 8; k.rect(30, y, 110, 8.2, c % 2 ? k.c.line : k.c.soft); k.rect(36, y + 2, 70 + noise(i) * 28, 3.5, i > 8 && i < 12 ? k.c.red : k.c.mute, 1); }
    const a = Math.floor(9 / p.n), b = Math.floor(11 / p.n), whole = a === b, size = Math.min(20, (a + 1) * p.n) - a * p.n; k.text(`${Math.ceil(20 / p.n)} ${p.n > 19 ? "piece" : "pieces"}`, 162, 50, k.c.ink, 15, "left", 700); k.text(whole ? "The answer is whole" : "The answer is cut", 162, 82, whole ? k.c.blue : k.c.red, 13, "left", 600); if (whole) k.text(`with ${size - 3} other ${size === 4 ? "line" : "lines"}`, 162, 102, k.c.mute, 12);
  } },
  embedding: { of: "Embedding", dur: 0, task: "Move the red question. It finds the words closest in meaning.", p: [["x", "Question about", 0, 100, 2, 10, ""]], draw(k, t, p) {
    const w = [["cat", 50, 50], ["dog", 78, 78], ["horse", 40, 92], ["bread", 150, 128], ["cheese", 178, 104], ["apple", 196, 142], ["bus", 262, 40], ["train", 240, 70], ["car", 288, 76]], u = p.x / 100, q = [lerp(58, 264, u), lerp(70, 60, u) + Math.sin(u * Math.PI) * 58], near = [...w].sort((a, b) => Math.hypot(a[1] - q[0], a[2] - q[1]) - Math.hypot(b[1] - q[0], b[2] - q[1])).slice(0, 3); near.forEach((a) => k.line([q, [a[1], a[2]]], k.c.line, 2)); w.forEach((a) => { const on = near.includes(a); k.circ(a[1], a[2], 4, on ? k.c.blue : k.c.mute); k.text(a[0], a[1], a[2] - 9, on ? k.c.blue : k.c.mute, 12, "center", on ? 700 : 500); }); k.circ(...q, 7, k.c.red); k.text("a map drawn by hand, only to show the idea", 160, 172, k.c.mute, 10, "center");
  } },
  promptcache: { of: "Prompt caching", dur: 0, task: "How much of each request must stay the same to halve the bill?", p: [["s", "Same beginning", 0, 95, 5, 0, "%"]], draw(k, t, p) {
    const s = p.s / 100; let total = 0; for (let i = 0; i < 5; i++) { const y = 40 + i * 22, w = 200, old = i ? s : 0; k.rect(30, y, w * s, 15, i ? k.c.line : k.c.blue); k.rect(30 + w * s, y, w * (1 - s), 15, k.c.blue); const cost = old * 0.1 + 1 - old; total += cost; k.text(cost.toFixed(2), 285, y + 12, k.c.mute, 12, "right"); } k.text(`5 requests cost ${total.toFixed(1)} instead of 5`, 30, 26, k.c.ink, 14, "left", 700); k.text("example: the grey, repeated part costs a tenth", 30, 168, k.c.mute, 11);
  } },
  streaming: { of: "Streaming", dur: 5200, task: "Switch 0 and 1. Which wait feels shorter?", p: [["s", "Show words at once", 0, 1, 1, 0, ""]], draw(k, t, p) {
    const done = 3600, n = p.s ? Math.floor(clamp((t - 300) / (done - 300)) * 40) : t > done ? 40 : 0; k.rect(30, 20, 260, 130, k.c.soft, 10); let x = 46, y = 40; for (let i = 0; i < 40; i++) { const w = 14 + noise(i) * 26; if (x + w > 276) { x = 46; y += 17; } if (i < n) k.rect(x, y, w, 6, k.c.ink, 2); x += w + 6; } if (!n) for (let i = 0; i < 3; i++) k.circ(146 + i * 14, 85, 4, Math.floor(t / 250) % 3 === i ? k.c.blue : k.c.line); k.text(`${(Math.min(t, done) / 1000).toFixed(1)} s`, 290, 170, k.c.mute, 12, "right");
  } },
  parallelagents: { of: "Parallel agents", dur: 0, task: "Get the 12 files read in 4 minutes.", p: [["n", "Helpers at once", 1, 6, 1, 1, ""]], draw(k, t, p) {
    const m = Math.ceil(12 / p.n); for (let i = 0; i < 12; i++) k.rect(30 + Math.floor(i / p.n) * 21.5, 44 + (i % p.n) * 18, 19, 14, k.c.blue, 3); k.text(`12 files, ${m} minutes`, 30, 28, k.c.ink, 14, "left", 700); k.line([[30, 156], [290, 156]], k.c.mute); k.line([[30 + m * 21.5, 40], [30 + m * 21.5, 160]], k.c.red, 2, [4, 4]); k.text("time", 290, 172, k.c.mute, 11, "right");
  } },
  outlier: { of: "Outlier", dur: 0, task: "Pull one value away from the rest. When would you check it for a mistake?", p: [["v", "Red value", 50, 300, 10, 60, ""]], draw(k, t, p) {
    const v = Array.from({ length: 14 }, (_, i) => 45 + noise(i) * 30), all = [...v, p.v], avg = all.reduce((a, b) => a + b) / 15, X = (m) => 20 + m * 0.92; k.line([[20, 110], [300, 110]], k.c.mute); v.forEach((m, i) => k.circ(X(m), 102 - (i % 4) * 11, 4.5, k.c.blue)); k.circ(X(p.v), 102, 6, k.c.red); k.line([[X(avg), 50], [X(avg), 122]], k.c.ink, 2); k.text(`average ${Math.round(avg)}`, X(avg), 140, k.c.ink, 12, "center", 600);
  } },
  samplesize: { of: "Sample size", dur: 0, task: "The truth is 50%. How many people must you ask to trust a single survey?", p: [["n", "People asked", 10, 1000, 10, 10, ""]], draw(k, t, p) {
    const X = (v) => 160 + (v - 50) * 3.2; k.line([[X(50), 34], [X(50), 146]], k.c.red, 2, [4, 4]); for (let i = 0; i < 24; i++) k.circ(clamp(X(50 + bell(i) * 2 * 50 / Math.sqrt(p.n)), 8, 312), 40 + i * 4.4, 3.5, k.c.blue); k.line([[16, 150], [304, 150]], k.c.mute); [10, 30, 50, 70, 90].forEach((v) => k.text(`${v}%`, X(v), 166, k.c.mute, 11, "center")); k.text("24 surveys, one dot each", 16, 24, k.c.ink, 13, "left", 600);
  } },
  percentile: { of: "Percentile", dur: 0, task: "Find the height that 90 of 100 people do not reach.", p: [["q", "People below", 5, 95, 5, 50, "%"]], draw(k, t, p) {
    const n = 40, h = (u) => 172 + Math.log(u / (1 - u)) * 5.2; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, y = (h(u) - 140) * 1.9; k.rect(24 + i * 6.8, 150 - y, 5, y, u * 100 < p.q ? k.c.blue : k.c.line, 1); } const x = 24 + (p.q / 100) * n * 6.8 - 1; k.line([[x, 26], [x, 154]], k.c.red, 2); k.text(`${p.q} of 100 are smaller than ${Math.round(h(p.q / 100))} cm`, 24, 18, k.c.ink, 13, "left", 700); k.text("people in order of height", 24, 170, k.c.mute, 11);
  } },
  seasonality: { of: "Seasonality", dur: 0, task: "Raise it until you could guess next December.", p: [["s", "Strength of the yearly wave", 0, 50, 2, 6, ""]], draw(k, t, p) {
    const X = (m) => 26 + m * 7.6, v = (m) => 92 - Math.cos(((m + 1) / 12) * TAU) * p.s - bell(m) * 12; for (let y = 0; y < 3; y++) { k.rect(X(y * 12 + 11) - 4, 24, 8, 126, k.c.soft); k.text("Dec", X(y * 12 + 11), 166, k.c.mute, 11, "center"); } k.line(Array.from({ length: 36 }, (_, m) => [X(m), v(m)]), k.c.blue, 2.5); k.line([[20, 150], [300, 150]], k.c.mute);
  } },
  trend: { of: "Trend", dur: 0, task: "How strong must it be to see it through the jumps?", p: [["s", "Rise a month", -3, 3, 0.25, 0.25, ""]], draw(k, t, p) {
    const X = (m) => 26 + m * 9.3, base = (m) => 86 - (m - 15) * p.s; k.line(Array.from({ length: 30 }, (_, m) => [X(m), base(m) - bell(m + 7) * 26]), k.c.mute, 2); k.line([[X(0), base(0)], [X(29), base(29)]], k.c.blue, 3.5); k.line([[20, 158], [300, 158]], k.c.line); k.text("30 months", 296, 173, k.c.mute, 11, "right");
  } },
  funnel: { of: "Funnel", dur: 0, task: "Lose fewer people at each step. How many more pay at the end?", p: [["s", "Stay at each step", 20, 95, 5, 40, "%"]], draw(k, t, p) {
    ["Visit", "Look at a product", "Basket", "Pay"].forEach((s, i) => { const v = 1000 * (p.s / 100) ** i, w = (v / 1000) * 156; k.rect(118 + (156 - w) / 2, 16 + i * 39, Math.max(1.5, w), 30, i === 3 ? k.c.red : k.c.blue, 3); k.text(s, 12, 35 + i * 39, k.c.ink, 11); k.text(String(Math.round(v)), 312, 35 + i * 39, k.c.mute, 11, "right"); });
  } },
  conversion: { of: "Conversion rate", dur: 0, task: "100 people come to the shop. Set what is normal for you, then what you dream of.", p: [["n", "Visitors who buy", 0, 30, 1, 2, ""]], draw(k, t, p) {
    for (let i = 0; i < 100; i++) k.circ(35 + (i % 20) * 13.2, 48 + Math.floor(i / 20) * 19, 5, i < p.n ? k.c.blue : k.c.line); k.text(`${p.n} of 100 buy: ${p.n}%`, 30, 28, k.c.ink, 14, "left", 700); k.text(`1,000 visitors would bring ${p.n * 10} orders`, 30, 162, k.c.mute, 12);
  } },
  samplingbias: { of: "Sampling bias", dur: 0, task: "In the city, 30% like our shop. What do you hear if you ask only inside it?", p: [["b", "Asked inside our shop", 0, 100, 5, 0, "%"]], draw(k, t, p) {
    const v = 30 + (p.b / 100) * 60; k.text("In the city", 30, 40, k.c.mute, 12); k.rect(30, 48, 260, 24, k.c.soft, 4); k.rect(30, 48, 78, 24, k.c.blue, 4); k.text("30% like us", 118, 65, k.c.ink, 12); k.text("In our survey", 30, 104, k.c.mute, 12); k.rect(30, 112, 260, 24, k.c.soft, 4); k.rect(30, 112, v * 2.6, 24, k.c.red, 4); k.text(`${Math.round(v)}% like us`, 30, 156, k.c.red, 13, "left", 700);
  } },
  regression: { of: "Regression analysis", dur: 0, task: "Tilt the line until the red distances are as small as possible.", p: [["a", "Slope", -1, 2, 0.1, -0.4, ""]], draw(k, t, p) {
    const pts = Array.from({ length: 12 }, (_, i) => [50 + i * 20, 90 - (i - 5.5) * 20 * 0.4 + bell(i + 3) * 24]), f = (x) => 90 - (x - 160) * p.a * 0.5; let e = 0; pts.forEach(([x, y]) => { e += (y - f(x)) ** 2; k.line([[x, y], [x, f(x)]], k.c.red, 1.5); }); k.line([[34, f(34)], [286, f(286)]], k.c.blue, 3); pts.forEach(([x, y]) => k.circ(x, y, 4, k.c.ink)); k.text(`squared distances: ${Math.round(e / 100)}`, 16, 174, k.c.red, 12, "left", 600);
  } },
  heatmap: { of: "Heatmap", dur: 0, task: "Find the busiest hour. Then switch the colours on and find it again.", p: [["c", "Colours", 0, 1, 1, 0, ""]], draw(k, t, p) {
    ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, y) => { k.text(d, 14, 37 + y * 29, k.c.mute, 11); for (let x = 0; x < 9; x++) { const v = Math.round(99 * clamp(0.12 + noise(x + y * 9) * 0.35 + Math.exp(-((x - 6) ** 2) / 3 - ((y - 3) ** 2) / 1.5) * 0.52)); if (p.c) k.alpha(v / 100, () => k.rect(46 + x * 29, 18 + y * 29, 28, 28, k.c.red, 2)); else k.box(46 + x * 29, 18 + y * 29, 28, 28, k.c.line, 2, 1); k.text(String(v), 60 + x * 29, 37 + y * 29, k.c.ink, 11, "center"); } });
  } },
  fixedcosts: { of: "Fixed costs", dur: 0, task: "Bake more. Which bar does not care?", p: [["n", "Cakes sold", 0, 100, 5, 20, ""]], draw(k, t, p) {
    [["Rent", 10000, k.c.red], ["Flour, eggs, boxes", p.n * 120, k.c.blue]].forEach(([s, v, c], i) => { k.text(s, 30, 34 + i * 54, k.c.ink, 13); k.rect(30, 42 + i * 54, Math.max(1, v / 60), 22, c, 3); k.text(v.toLocaleString("en"), 38 + v / 60, 58 + i * 54, k.c.mute, 12); }); k.text(p.n ? `Rent in one cake: ${Math.round(10000 / p.n)} Kč` : "Nothing sold, the rent is still due", 30, 156, k.c.red, 13, "left", 700);
  } },
  burnrate: { of: "Burn rate", dur: 0, task: "The company has 6 million. Make it last 18 months.", p: [["b", "Gone every month", 100, 1000, 25, 600, "k"]], draw(k, t, p) {
    const n = 6000 / p.b; for (let m = 0; m < 24; m++) { const v = Math.max(0, 6000 - m * p.b); k.rect(26 + m * 11.4, 150 - v / 54, 9, Math.max(1, v / 54), v ? k.c.blue : k.c.red, 1); } k.line([[20, 151], [304, 151]], k.c.mute); k.text(`Empty after ${Math.floor(n)} months`, 300, 26, n < 18 ? k.c.red : k.c.blue, 14, "right", 700); k.text("24 months", 300, 168, k.c.mute, 11, "right");
  } },
  diversification: { of: "Diversification", dur: 0, task: "Add companies until one bad day no longer hurts.", p: [["n", "Companies you own", 1, 30, 1, 1, ""]], draw(k, t, p) {
    let y = 90; const pts = [[24, y]]; for (let d = 1; d < 90; d++) { let s = 0; for (let i = 0; i < p.n; i++) s += bell(d * 31 + i * 173); y = clamp(y - (s / p.n) * 7 - 0.15, 14, 160); pts.push([24 + d * 3.1, y]); } k.line([[24, 90], [300, 90]], k.c.line, 1.5, [4, 4]); k.line(pts, k.c.blue, 2.5); k.text("value of your money, invented numbers", 24, 175, k.c.mute, 11);
  } },
  payback: { of: "Payback period", dur: 0, task: "The machine costs 120,000. What must it save to be free in a year?", p: [["s", "Saves a month", 2, 30, 1, 5, "k"]], draw(k, t, p) {
    const X = (m) => 30 + m * 7.4, Y = (v) => 100 - v * 0.55, n = 120 / p.s, end = Math.min(36, 235 / p.s); k.line([[30, 100], [300, 100]], k.c.mute); k.line([[X(0), Y(-120)], [X(end), Y(p.s * end - 120)]], k.c.blue, 3); if (n <= 36) k.circ(X(n), 100, 6, k.c.red); k.text(n <= 36 ? `Money back after ${Math.ceil(n)} months` : "Not back in 3 years", 30, 24, n <= 36 ? k.c.ink : k.c.red, 14, "left", 700); k.text("36 months", 300, 116, k.c.mute, 11, "right");
  } },
  depreciation: { of: "Depreciation", dur: 0, task: "The van cost 600,000. Spread the price over the years you will use it.", p: [["y", "Years of use", 1, 10, 1, 5, ""]], draw(k, t, p) {
    for (let i = 0; i <= 10; i++) { const v = Math.max(0, 1 - i / p.y); k.rect(30 + i * 24.5, 150 - v * 110, 19, Math.max(1, v * 110), k.c.blue, 2); k.text(String(i), 39 + i * 24.5, 166, k.c.mute, 11, "center"); } k.text(`Each year it loses ${Math.round(600 / p.y)},000`, 300, 24, k.c.ink, 14, "right", 700);
  } },
  margin: { of: "Profit margin", dur: 0, task: "Making it costs 50. Keep 40% of the price for yourself.", p: [["p", "Price", 50, 200, 1, 60, "Kč"]], draw(k, t, p) {
    const w = p.p * 1.35, c = 50 * 1.35; k.rect(24, 60, w, 44, k.c.blue, 4); k.rect(24, 60, c, 44, k.c.line, 4); k.text("cost 50", 32, 87, k.c.ink, 12); k.text(`price ${p.p}`, 24, 48, k.c.ink, 13, "left", 600); k.text(`${Math.round(((p.p - 50) / p.p) * 100)}% of the price is yours`, 24, 140, k.c.blue, 16, "left", 700);
  } },
  anchoring: { of: "Price anchoring", dur: 0, task: "Switch 0 and 1. Does 990 feel different?", p: [["a", "Show the big plan first", 0, 1, 1, 0, ""]], draw(k, t, p) {
    (p.a ? [["Company", "2,900", 30], ["Team", "990", 120], ["One person", "390", 210]] : [["Team", "990", 75], ["One person", "390", 165]]).forEach(([s, v, x]) => { const on = v === "990"; k.box(x, 40, 80, 100, on ? k.c.blue : k.c.line, 8, on ? 3 : 1.5); k.text(s, x + 40, 68, k.c.mute, 12, "center"); k.text(v, x + 40, 104, on ? k.c.blue : k.c.ink, 20, "center", 700); });
  } },
  eisenhower: { of: "Eisenhower matrix", dur: 0, task: "Place tax papers due tomorrow. Then learning English.", p: [["u", "Urgent", 0, 100, 5, 80, ""], ["i", "Important", 0, 100, 5, 20, ""]], draw(k, t, p) {
    const u = p.u >= 50, i = p.i >= 50; [["Plan a time", 0, 1], ["Do it now", 1, 1], ["Drop it", 0, 0], ["Give it to someone", 1, 0]].forEach(([s, a, b]) => { const x = 46 + a * 124, y = b ? 10 : 82, on = !!a === u && !!b === i; k.rect(x, y, 121, 69, on ? k.c.blue : k.c.soft, 5); k.text(s, x + 60, y + 20, on ? k.c.card : k.c.mute, 12, "center", 600); }); k.circ(46 + p.u * 2.45, 151 - p.i * 1.41, 7, k.c.red); k.text("urgent", 291, 168, k.c.mute, 11, "right"); k.g.save(); k.g.translate(36, 12); k.g.rotate(-Math.PI / 2); k.text("important", 0, 0, k.c.mute, 11, "right"); k.g.restore();
  } },
  criticalpath: { of: "Critical path", dur: 0, task: "Move the opening forward. Which work must get shorter?", p: [["a", "Walls and paint", 1, 12, 1, 9, "days"], ["b", "Website", 1, 12, 1, 4, "days"]], draw(k, t, p) {
    const D = 17, end = 1 + Math.max(p.a, p.b); k.rect(24, 72, D, 24, k.c.ink, 3); [[p.a, "walls and paint", 48], [p.b, "website", 116]].forEach(([n, s, y]) => { const c = n === Math.max(p.a, p.b); k.rect(24 + D, y, n * D, 24, c ? k.c.red : k.c.line, 3); k.text(s, 24 + D, y - 6, k.c.ink, 12); }); k.rect(24 + end * D, 72, D * 2, 24, k.c.ink, 3); k.text(`Open after ${end + 2} days`, 24, 24, k.c.ink, 14, "left", 700); k.text("red: one day longer here moves the opening", 24, 166, k.c.red, 11);
  } },
  interleaving: { of: "Interleaving", dur: 0, task: "Move from blocks to a mix. In which one must you think which method to use?", p: [["m", "Mixed", 0, 1, 1, 0, ""]], draw(k, t, p) {
    const c = [k.c.blue, k.c.red, k.c.mute], s = ["area", "volume", "angle"]; for (let i = 0; i < 12; i++) { const n = p.m ? [0, 2, 1, 2, 0, 1, 0, 1, 2, 1, 2, 0][i] : Math.floor(i / 4); k.rect(22 + (i % 6) * 47, 46 + Math.floor(i / 6) * 50, 42, 40, c[n], 5); k.text(s[n], 43 + (i % 6) * 47, 70 + Math.floor(i / 6) * 50, k.c.card, 11, "center", 600); } k.text("12 maths problems in one lesson", 22, 28, k.c.ink, 13, "left", 600);
  } },
  condformat: { of: "Conditional formatting", dur: 0, task: "Mark only the three worst delays.", p: [["l", "Turn red above", 0, 60, 2, 4, "min"]], draw(k, t, p) {
    const v = [3, 12, 48, 7, 0, 22, 5, 35, 9, 14, 52, 2, 18, 6, 27]; k.text("Minutes late", 22, 22, k.c.ink, 13, "left", 600); v.forEach((n, i) => { const x = 22 + (i % 5) * 55, y = 34 + Math.floor(i / 5) * 40, on = n > p.l; k.rect(x, y, 54, 39, on ? k.c.red : k.c.card); k.box(x, y, 54, 39, k.c.line, 0, 1); k.text(String(n), x + 27, y + 25, on ? k.c.card : k.c.ink, 14, "center", on ? 700 : 500); });
  } },
  churn: { of: "Churn", dur: 0, task: "Set 5%. How many of 1,000 are still here after two years?", p: [["c", "Leave each month", 0, 20, 1, 10, "%"]], draw(k, t, p) {
    const f = (m) => (1 - p.c / 100) ** m; for (let m = 0; m <= 24; m++) k.rect(24 + m * 11.2, 150 - f(m) * 112, 9, Math.max(1, f(m) * 112), k.c.blue, 1); k.line([[20, 151], [304, 151]], k.c.mute); k.text(`${Math.round(1000 * f(24))} of 1,000 customers still here`, 300, 24, k.c.ink, 14, "right", 700); k.text("24 months, nobody new", 300, 168, k.c.mute, 11, "right");
  } },
  scopecreep: { of: "Scope creep", dur: 0, task: "Each wish is small, only two days. When do you miss the date?", p: [["n", "“Could you also…”", 0, 12, 1, 0, ""]], draw(k, t, p) {
    const D = 5.6, late = 20 + p.n * 2 - 30; k.rect(24, 74, 20 * D, 30, k.c.blue, 3); k.text("agreed work", 32, 93, k.c.card, 12, "left", 600); for (let i = 0; i < p.n; i++) k.rect(24 + (20 + i * 2) * D + 1, 74, 2 * D - 2, 30, k.c.red, 2); k.line([[24 + 30 * D, 50], [24 + 30 * D, 126]], k.c.ink, 2, [4, 4]); k.text("promised date", 24 + 30 * D, 142, k.c.ink, 12, "center"); k.text(late > 0 ? `${late} days late` : "On time", 24, 32, late > 0 ? k.c.red : k.c.blue, 15, "left", 700);
  } },
  bruteforce: { of: "Brute-force attack", dur: 0, task: "How long must a password be so that trying everything takes a lifetime?", p: [["n", "Random characters", 4, 16, 1, 6, ""]], draw(k, t, p) {
    const s = 62 ** p.n / 1e10, u = [["seconds", 1], ["minutes", 60], ["hours", 3600], ["days", 86400], ["years", 31557600]].filter(([, x]) => s >= x).pop(), say = !u ? "less than a second" : s / u[1] > 1e6 ? "more than a million years" : `${Math.round(s / u[1]).toLocaleString("en")} ${u[0]}`; for (let i = 0; i < p.n; i++) { k.box(24 + i * 17, 54, 15, 24, k.c.blue, 3); k.circ(31.5 + i * 17, 66, 3, k.c.ink); } k.text(`All tried in: ${say}`, 24, 116, s > 2.5e9 ? k.c.blue : k.c.red, 14, "left", 700); k.text("letters and digits, 10 billion guesses a second", 24, 146, k.c.mute, 11);
  } },
  autoscaling: { of: "Autoscaling", dur: 0, task: "Switch it on. Compare the night with the evening.", p: [["a", "Follow the visitors", 0, 1, 1, 0, ""]], draw(k, t, p) {
    let lost = 0, idle = 0; for (let h = 0; h < 24; h++) { const v = 1.2 + 6 * Math.exp(-((h - 19) ** 2) / 14) + 2.4 * Math.exp(-((h - 11) ** 2) / 10), n = p.a ? Math.ceil(v) : 4, x = 28 + h * 11; lost += Math.max(0, v - n); idle += Math.max(0, n - v); k.rect(x, 146 - n * 13, 10, n * 13, k.c.line); k.rect(x + 2.5, 146 - v * 13, 5, v * 13, v > n ? k.c.red : k.c.blue, 1); } k.line([[24, 147], [296, 147]], k.c.mute); k.text(lost > 0.5 ? "Too few servers in the evening" : "Enough servers all day", 28, 24, lost > 0.5 ? k.c.red : k.c.blue, 14, "left", 700); k.text("grey: servers, colour: visitors", 28, 168, k.c.mute, 11); k.text("24 h", 296, 168, k.c.mute, 11, "right");
  } },
};
