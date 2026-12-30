// Small canvas demos on a 320 x 180 stage. draw(k, t, p): kit, ms inside the loop, slider values.
// Text inside a demo must not name the term, because demos are also shown as questions.
import { MORE } from "./demos-more.js";
export const W = 320, H = 180;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const out = (t) => 1 - (1 - clamp(t)) ** 3;
const GROUND = 140;

export function kit(g, c) {
  const k = {
    g, c,
    rect(x, y, w, h, fill, r = 0) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); },
    box(x, y, w, h, stroke, r = 0, lw = 1.5) { g.strokeStyle = stroke; g.lineWidth = lw; g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); },
    circ(x, y, r, fill) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fill(); },
    line(pts, stroke, lw = 2, dash = []) { g.strokeStyle = stroke; g.lineWidth = lw; g.setLineDash(dash); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); },
    text(s, x, y, fill = c.ink, size = 12, align = "left", weight = 500) { g.fillStyle = fill; g.font = `${weight} ${size}px "Instrument Sans", system-ui, sans-serif`; g.textAlign = align; g.fillText(s, x, y); },
    floor() { k.rect(0, GROUND, W, H - GROUND, c.soft); k.line([[0, GROUND], [W, GROUND]], c.mute, 1.5); },
    alpha(a, fn) { g.save(); g.globalAlpha *= clamp(a); fn(); g.restore(); },
  };
  return k;
}
const lines = (k, x, y, widths, fill = k.c.line, gap = 11) => widths.forEach((w, i) => k.rect(x, y + i * gap, w, 5, fill, 2));

export const DEMOS = {
  ...MORE,
  hitstop: { dur: 1700, task: "Compare 0 ms with 120 ms. Where does it turn from heavy to broken?", p: [["ms", "Freeze", 0, 300, 10, 90, "ms"]], draw(k, t, p) {
    const hit = 600, tt = t < hit ? t : t < hit + p.ms ? hit : t - p.ms, a = clamp((tt - 420) / 180), fly = out((tt - hit) / 450) * 70;
    k.floor(); k.rect(100, 95, 26, 45, k.c.blue, 5);
    const ang = lerp(-2, 0.1, a), x = 124, y = 112; k.line([[x, y], [x + Math.cos(ang) * 48, y + Math.sin(ang) * 48]], k.c.ink, 5);
    k.rect(164 + fly, 95, 26, 45, t >= hit && t < hit + Math.max(p.ms, 40) ? k.c.ink : k.c.red, 5);
  } },
  shake: { dur: 1800, task: "Find the lowest strength that still feels like an explosion.", p: [["amp", "Strength", 0, 24, 1, 9, "px"], ["len", "Length", 100, 1000, 50, 400, "ms"]], draw(k, t, p) {
    const q = t - 500, tr = q > 0 ? clamp(1 - q / p.len) ** 2 : 0;
    k.g.save(); k.g.translate(Math.sin(t * 0.09) * p.amp * tr, Math.cos(t * 0.113) * p.amp * tr);
    k.floor(); k.rect(60, 100, 26, 40, k.c.blue, 5); k.rect(260, 90, 34, 50, k.c.line);
    if (q > 0 && q < 500) k.alpha(1 - q / 500, () => k.circ(190, 120, 15 + out(q / 300) * 45, k.c.red)); else if (q <= 0) k.circ(190, 130, 10, k.c.ink);
    k.g.restore();
  } },
  coyote: { dur: 2300, task: "The jump comes 90 ms too late. Make it work anyway.", p: [["win", "Grace period", 0, 200, 10, 0, "ms"], ["late", "Pressed late by", 0, 200, 10, 90, "ms"]], draw(k, t, p) {
    const v = 0.12, edge = 1000, press = edge + p.late, ok = p.late <= p.win, G = 0.0009, x = 30 + t * v;
    const fall = (d) => (G * d * d) / 2; let y = 0;
    if (t > edge) { y = fall(t - edge); if (ok && t > press) { const d = t - press; y = fall(p.late) - 0.32 * d + (G * d * d) / 2; } }
    if (ok && t > press + 350 && x > 222 && y > 0) y = 0;
    k.rect(0, 110, 150, 70, k.c.soft); k.rect(225, 110, 95, 70, k.c.soft); k.line([[0, 110], [150, 110]], k.c.mute); k.line([[225, 110], [320, 110]], k.c.mute);
    if (y < 90) k.rect(x - 9, 88 + y, 18, 22, k.c.blue, 4);
    k.line([[30 + press * v, 60], [30 + press * v, 82]], k.c.red, 2); k.text("jump pressed", 30 + press * v, 52, k.c.red, 11, "center");
    if (t > press + 250) k.text(ok ? "Jump accepted" : "Jump ignored", 160, 26, ok ? k.c.blue : k.c.red, 13, "center", 600);
  } },
  buffer: { dur: 2000, task: "The press comes 100 ms before landing. Make the game remember it.", p: [["win", "Remember for", 0, 200, 10, 0, "ms"], ["early", "Pressed early by", 0, 200, 10, 100, "ms"]], draw(k, t, p) {
    const land = 800, ok = p.early <= p.win; let y = t < land ? 100 * (1 - (t / land) ** 2) : 0;
    if (ok && t > land) { const d = t - land; y = Math.max(0, 0.36 * d - 0.00045 * d * d); }
    k.floor(); k.rect(150, GROUND - 26 - y, 22, 26, k.c.blue, 4);
    if (t > land - p.early) k.text("jump pressed", 185, 60, k.c.red, 12);
    if (t > land + 120) k.text(ok ? "Jumps on landing" : "Nothing happens", 185, 80, ok ? k.c.blue : k.c.red, 12, "left", 600);
  } },
  easing: { dur: 2000, task: "Which strength would you use for a menu that opens 100 times a day?", p: [["pow", "Strength", 1, 6, 0.5, 3, ""]], draw(k, t, p) {
    const u = clamp((t - 300) / 1000), e = 1 - (1 - u) ** p.pow;
    k.text("constant speed", 30, 48, k.c.mute, 11); k.line([[30, 70], [290, 70]], k.c.line); k.circ(30 + u * 260, 70, 10, k.c.mute);
    k.text("fast start, soft stop", 30, 108, k.c.blue, 11); k.line([[30, 130], [290, 130]], k.c.line); k.circ(30 + e * 260, 130, 10, k.c.blue);
  } },
  squash: { dur: 1100, task: "Go from stone to jelly. Stop where it still looks like a ball.", p: [["amt", "Amount", 0, 0.6, 0.05, 0.25, ""]], draw(k, t, p) {
    const u = t / 1100, y = 100 * (1 - (2 * u - 1) ** 2), near = clamp(1 - y / 18), sy = 1 - p.amt * near + p.amt * 0.5 * clamp(Math.abs(2 * u - 1) * 1.2 - 0.2) * (1 - near), sx = 1 / sy;
    k.floor(); k.g.fillStyle = k.c.blue; k.g.beginPath(); k.g.ellipse(160, GROUND - y - 18 * sy, 18 * sx, 18 * sy, 0, 0, 7); k.g.fill();
  } },
  knockback: { dur: 1600, task: "Set a push that keeps the target within reach for a second hit.", p: [["f", "Push", 0, 140, 5, 60, "px"]], draw(k, t, p) {
    const h = 500, a = clamp((t - 380) / 120) * (1 - clamp((t - 560) / 200));
    k.floor(); k.box(98, 90, 74, 50, k.c.line, 4); k.text("reach", 135, 84, k.c.mute, 11, "center");
    k.rect(70, 95, 26, 45, k.c.blue, 5); k.rect(94, 112, 14 + a * 44, 7, k.c.ink, 3); k.rect(150 + out((t - h) / 250) * p.f, 95, 26, 45, k.c.red, 5);
  } },
  particles: { dur: 1400, task: "Start at 0 on both, then add one thing at a time.", p: [["n", "Particles", 0, 40, 1, 14, ""], ["pop", "Pop size", 1, 2, 0.05, 1.35, "x"]], draw(k, t, p) {
    const q = t - 400, s = q > 0 ? lerp(p.pop, 1, out(q / 220)) : 1;
    k.floor(); if (q < 250) k.circ(160, 85, 13 * s, k.c.blue);
    if (q > 0) { for (let i = 0; i < p.n; i++) { const a = i * 2.4, r = out(q / 600) * (24 + (i % 5) * 9); k.alpha(1 - q / 650, () => k.circ(160 + Math.cos(a) * r, 85 + Math.sin(a) * r, 3, k.c.blue)); } k.alpha(1 - (q - 500) / 300, () => k.text("+1", 160, 70 - out(q / 700) * 26, k.c.ink, 16, "center", 700)); }
  } },
  loop: { dur: 6000, task: "Shorten the round. When does it turn from relaxing to hectic?", p: [["sec", "One round", 2, 60, 1, 20, "s"]], draw(k, t, p) {
    const names = ["Plant", "Wait", "Harvest", "Sell", "Upgrade"], u = ((t / 1000 / p.sec) * 6) % 1; k.box(100, 30, 120, 120, k.c.line, 60, 3);
    names.forEach((n, i) => { const a = (i / 5) * 6.283 - 1.57, x = 160 + Math.cos(a) * 60, y = 90 + Math.sin(a) * 60, on = Math.floor(u * 5) === i; k.circ(x, y, on ? 9 : 6, on ? k.c.blue : k.c.mute); k.text(n, x + Math.cos(a) * 20, y + 4 + Math.sin(a) * 16, on ? k.c.blue : k.c.ink, 12, Math.abs(Math.cos(a)) < 0.2 ? "center" : Math.cos(a) > 0 ? "left" : "right", on ? 700 : 500); });
    k.text(`${Math.round(3600 / p.sec)} per hour`, 160, 95, k.c.mute, 11, "center");
  } },
  telegraph: { dur: 2400, task: "A person needs about 300 ms to dodge. Find the fair minimum.", p: [["ms", "Warning time", 0, 1200, 50, 150, "ms"]], draw(k, t, p) {
    const start = 700, hit = start + p.ms, safe = p.ms >= 300, dodge = safe ? out((t - start - 280) / 150) : 0;
    k.floor(); if (t > start && t < hit + 150) k.alpha(t < hit ? 0.35 : 0.9, () => k.rect(70, GROUND - 5, 60, 5, k.c.red));
    const up = clamp((t - start) / Math.max(60, p.ms * 0.4)), down = clamp((t - hit) / 80), a = lerp(lerp(-0.4, -1.7, up), -3.1, down);
    k.rect(150, 70, 44, 70, k.c.red, 6); k.line([[155, 90], [155 + Math.cos(a) * 62, 90 + Math.sin(a) * 62]], k.c.ink, 9);
    k.rect(90 - dodge * 62, 112, 20, 28, k.c.blue, 4); if (t > hit + 120) k.text(safe ? "Dodged" : "Hit without a chance", 250, 40, safe ? k.c.blue : k.c.red, 12, "center", 600);
  } },
  curve: { dur: 0, task: "Keep the red line inside the band for all levels.", p: [["s", "Growth of challenge", 0.2, 3, 0.1, 2.2, "x"]], draw(k, t, p) {
    const f = (u, s) => 150 - 110 * (0.12 + 0.65 * u ** 0.9 * s), sk = Array.from({ length: 27 }, (_, i) => i / 26);
    k.g.fillStyle = k.c.soft; k.g.beginPath(); sk.forEach((u) => k.g.lineTo(30 + u * 260, f(u, 1) - 20)); [...sk].reverse().forEach((u) => k.g.lineTo(30 + u * 260, f(u, 1) + 20)); k.g.fill();
    k.line(sk.map((u) => [30 + u * 260, f(u, 1)]), k.c.blue); k.line(sk.map((u) => [30 + u * 260, Math.max(8, f(u, p.s))]), k.c.red, 3);
    k.text("player skill", 288, f(1, 1) + 38, k.c.blue, 11, "right"); k.text(p.s > 1.25 ? "too hard: they quit" : p.s < 0.75 ? "too easy: they get bored" : "good challenge", 40, 24, k.c.red, 12, "left", 600); k.text("time", 288, 172, k.c.mute, 11, "right");
  } },
  sink: { dur: 0, task: "Keep gold valuable: let it grow slowly, not explode.", p: [["i", "Gold earned", 0, 100, 5, 90, "/min"], ["o", "Gold spent", 0, 100, 5, 30, "/min"]], draw(k, t, p) {
    const n = p.i - p.o, pts = Array.from({ length: 28 }, (_, i) => [30 + i * 9.6, clamp(140 - n * i * 0.05, 12, 150)]);
    k.line([[30, 150], [290, 150]], k.c.line); k.line(pts, n > 30 ? k.c.red : k.c.blue, 3); k.text("gold per player", 30, 24, k.c.mute, 11); k.text("30 days", 290, 168, k.c.mute, 11, "right");
    k.text(n > 30 ? "Prices mean nothing" : n < 0 ? "Players run out" : "Gold keeps its value", 290, 24, k.c.ink, 12, "right", 600);
  } },
  gi: { dur: 0, task: "Set 0, then find a value that looks natural and not painted.", p: [["b", "Bounced light", 0, 1, 0.05, 0.5, ""]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#23252c"); k.rect(0, 0, 90, H, "#c8321f"); k.rect(90, 140, 230, 40, "#8d9099");
    let gr = k.g.createLinearGradient(90, 0, 270, 0); gr.addColorStop(0, `rgba(230,60,35,${p.b * 0.75})`); gr.addColorStop(1, "rgba(230,60,35,0)"); k.rect(90, 140, 230, 40, gr);
    gr = k.g.createRadialGradient(188, 72, 4, 175, 95, 55); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6c6f78"); k.circ(175, 95, 45, gr);
    gr = k.g.createLinearGradient(130, 0, 190, 0); gr.addColorStop(0, `rgba(230,60,35,${p.b})`); gr.addColorStop(1, "rgba(230,60,35,0)"); k.circ(175, 95, 45, gr);
  } },
  ao: { dur: 0, task: "Make the boxes stand on the floor without looking dirty.", p: [["s", "Contact shade", 0, 1, 0.05, 0.45, ""]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#c9ccd3"); k.rect(0, 105, W, 75, "#b5b8c0");
    const shade = (x, y, w) => { k.g.save(); k.g.filter = "blur(6px)"; k.g.fillStyle = `rgba(15,18,28,${p.s})`; k.g.beginPath(); k.g.ellipse(x, y, w, 9, 0, 0, 7); k.g.fill(); k.g.restore(); };
    shade(120, 142, 46); shade(212, 137, 32); k.rect(80, 62, 80, 80, "#d9a55f"); k.rect(186, 85, 52, 52, "#c08c49");
    const gr = k.g.createLinearGradient(0, 105, 0, 142); gr.addColorStop(0, "rgba(15,18,28,0)"); gr.addColorStop(1, `rgba(15,18,28,${p.s * 0.6})`); k.rect(80, 105, 80, 37, gr); k.rect(186, 105, 52, 32, gr);
  } },
  rim: { dur: 0, task: "Use just enough that the figure separates from the wall.", p: [["i", "Light from behind", 0, 1, 0.05, 0.7, ""]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#12151d"); const fig = (dx, col) => { k.circ(160 + dx, 58, 22, col); k.rect(128 + dx, 84, 64, 96, col, 22); };
    k.alpha(p.i, () => fig(3.5, "#8ec5ff")); fig(0, "#1a1e29");
  } },
  bloom: { dur: 0, task: "Glow for the sign, but keep it readable.", p: [["r", "Glow", 0, 40, 1, 14, "px"]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#141824"); k.g.save(); k.g.shadowColor = "#ff4d6d"; k.g.shadowBlur = p.r * 2; for (let i = 0; i < 1 + p.r / 12; i++) { k.box(70, 50, 180, 80, "#ff8fa3", 14, 4); k.text("OPEN", 160, 104, "#ffd3da", 42, "center", 700); } k.g.restore();
  } },
  fov: { dur: 0, task: "See the posts at the sides without stretching them too much.", p: [["d", "Angle", 40, 130, 5, 60, "°"]], draw(k, t, p) {
    const f = 160 / Math.tan((p.d * Math.PI) / 360); k.rect(0, 90, W, 90, k.c.soft);
    for (let z = 9; z >= 1; z--) for (const s of [-1, 1]) { const Z = z * 60, x = 160 + (s * 110 * f) / Z, h = (90 * f) / Z, w = (14 * f) / Z; k.rect(x - w / 2, 90 - h * 0.6, w, h, z % 2 ? k.c.blue : k.c.mute); }
  } },
  deadzone: { dur: 6000, task: "Make the view stay calm for small steps, but follow long runs.", p: [["z", "Free area", 0, 200, 10, 0, "px"]], draw(k, t, p) {
    const px = (m) => (m < 3000 ? Math.sin(m / 160) * 26 : Math.sin(((m - 3000) / 3000) * Math.PI) * 220); let cam = 0;
    for (let m = 0; m <= t; m += 16) { const d = px(m) - cam, z = p.z / 2; if (d > z) cam = px(m) - z; else if (d < -z) cam = px(m) + z; }
    k.floor(); for (let i = -4; i < 9; i++) k.rect(i * 80 - cam + 30, 85, 20, 55, k.c.line); if (p.z) k.box(160 - p.z / 2 - 9, 40, p.z + 18, 104, k.c.red, 4); k.rect(151 + px(t) - cam, 114, 18, 26, k.c.blue, 4);
  } },
  parallax: { dur: 8000, task: "Set 0, then slowly add depth.", p: [["d", "Speed difference", 0, 1, 0.05, 0.7, ""]], draw(k, t, p) {
    const x = t * 0.08; [[0.15, 60, 90, k.c.soft], [0.45, 90, 60, k.c.line], [1, 118, 30, k.c.mute]].forEach(([s, y, w, col], j) => { const sp = lerp(1, s, p.d), step = w * 1.6; for (let i = -1; i < 14; i++) { const X = i * step - ((x * sp) % step); k.g.fillStyle = col; k.g.beginPath(); k.g.moveTo(X, 150); k.g.lineTo(X + w / 2, y); k.g.lineTo(X + w, 150); k.g.fill(); } }); k.rect(0, 150, W, 30, k.c.mute); k.rect(150, 126, 18, 24, k.c.blue, 4);
  } },
  silhouette: { dur: 0, task: "Raise it until you know at once who is who.", p: [["d", "Difference of shapes", 0, 1, 0.05, 0.1, ""]], draw(k, t, p) {
    const d = p.d; [[70, 26 - 8 * d, 60 + 45 * d], [160, 26 + 34 * d, 60 - 5 * d], [250, 26 + 14 * d, 60 - 28 * d]].forEach(([x, w, h], i) => { k.rect(x - w / 2, 150 - h, w, h, k.c.ink, 8); k.circ(x, 150 - h - 6, 12 - (i === 2 ? 3 * d : 0), k.c.ink); if (i === 2) for (let s = -2; s <= 2; s++) k.line([[x + s * 8, 150 - h + 6], [x + s * 13, 150 - h - 24 * d]], k.c.ink, 4); if (i === 0) k.line([[x + w / 2, 100], [x + w / 2 + 26 * d, 100 - 40 * d]], k.c.ink, 5); }); k.line([[20, 150], [300, 150]], k.c.line);
  } },
  value: { dur: 0, task: "Look at the grey copy on the right. Make the hero readable there.", p: [["c", "Lightness difference", 0, 50, 1, 6, "%"]], draw(k, t, p) {
    const L = 45, half = (x, sat) => { k.rect(x, 0, 160, H, `hsl(150 ${sat}% ${L}%)`); k.rect(x + 20, 95, 120, 60, `hsl(100 ${sat}% ${L - p.c * 0.5}%)`, 6); k.circ(x + 80, 68, 17, `hsl(15 ${sat * 1.6}% ${L + p.c * 0.9}%)`); k.rect(x + 62, 86, 36, 54, `hsl(15 ${sat * 1.6}% ${L + p.c * 0.9}%)`, 9); }; half(0, 45); half(160, 0);
  } },
  texel: { dur: 0, task: "Match the pixel size of the two crates.", p: [["n", "Pixels on right crate", 2, 32, 2, 4, ""]], draw(k, t, p) {
    const crate = (x, n) => { const s = 100 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const u = i / n, v = j / n, edge = u < 0.13 || v < 0.13 || u >= 0.87 || v >= 0.87 || Math.abs(u - v) < 0.07; k.rect(x + i * s, 40 + j * s, s + 0.4, s + 0.4, `hsl(33 45% ${(edge ? 34 : 54) + ((i * 7 + j * 13) % 5) * 2}%)`); } }; crate(45, 16); crate(175, p.n);
  } },
  context: { dur: 0, task: "Fill it up and see what happens to your first instruction.", p: [["n", "Messages so far", 1, 40, 1, 12, ""]], draw(k, t, p) {
    const cap = 24, lost = Math.max(0, p.n - cap); k.box(40, 40, 240, 80, lost ? k.c.red : k.c.mute, 6); for (let i = lost; i < p.n; i++) { const j = i - lost; k.rect(48 + (j % 12) * 19, 50 + Math.floor(j / 12) * 32, 15, 26, i === 0 ? k.c.red : k.c.blue, 3); }
    k.text(lost ? "Your first instruction no longer fits" : "Your first instruction (red) is still visible", 40, 28, lost ? k.c.red : k.c.ink, 12, "left", 600); k.text(`${Math.min(100, Math.round((p.n / cap) * 100))}% full`, 40, 140, k.c.mute, 12);
  } },
  aspect: { dur: 0, task: "Set a phone story: tall, about 0.56.", p: [["r", "Width divided by height", 0.5, 2.4, 0.02, 1, ""]], draw(k, t, p) {
    const h = Math.min(150, 280 / p.r), w = h * p.r, x = 160 - w / 2, y = 90 - h / 2; k.g.save(); k.g.beginPath(); k.g.rect(x, y, w, h); k.g.clip(); k.rect(0, 0, W, H, k.c.soft); k.circ(205, 55, 16, k.c.red); k.rect(0, 120, W, 60, k.c.line); k.rect(140, 78, 40, 60, k.c.blue, 5); k.g.restore(); k.box(x, y, w, h, k.c.ink);
  } },
  dof: { dur: 0, task: "Blur the background, but keep it recognisable.", p: [["b", "Background blur", 0, 14, 0.5, 5, "px"]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#27303f"); k.g.save(); k.g.filter = `blur(${p.b}px)`; [[40, 50, "#ffd27a"], [95, 32, "#ff9d6c"], [230, 45, "#ffd27a"], [285, 75, "#8fd3ff"], [60, 105, "#8fd3ff"]].forEach(([x, y, c]) => k.circ(x, y, 11, c)); for (let i = 0; i < 6; i++) k.rect(i * 58, 125, 44, 60, "#4a5870"); k.g.restore(); k.circ(160, 78, 26, "#f0c8a4"); k.rect(118, 108, 84, 80, "#d8472f", 24); k.circ(151, 76, 2.5, "#222"); k.circ(169, 76, 2.5, "#222");
  } },
  thirds: { dur: 0, task: "Move the lighthouse onto one of the lines.", p: [["x", "Position", 10, 90, 1, 50, "%"]], draw(k, t, p) {
    const x = (p.x / 100) * W, on = Math.abs(p.x - 33.3) < 3 || Math.abs(p.x - 66.7) < 3; k.rect(0, 0, W, 120, k.c.soft); k.rect(0, 120, W, 60, k.c.line); k.rect(x - 9, 50, 18, 72, k.c.blue); k.rect(x - 12, 38, 24, 13, k.c.red, 3); [1, 2].forEach((i) => { k.line([[(i * W) / 3, 0], [(i * W) / 3, H]], on ? k.c.blue : k.c.mute, 1, [4, 4]); k.line([[0, (i * H) / 3], [W, (i * H) / 3]], k.c.mute, 1, [4, 4]); });
  } },
  keylight: { dur: 0, task: "Move it around. Which angle looks friendly, and which one scary?", p: [["a", "Direction", 0, 360, 5, 225, "°"]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#171a22"); const a = (p.a * Math.PI) / 180, lx = Math.cos(a), ly = Math.sin(a), gr = k.g.createRadialGradient(160 + lx * 34, 90 + ly * 34, 4, 160 + lx * 10, 90 + ly * 10, 74); gr.addColorStop(0, "#ffe9c9"); gr.addColorStop(0.5, "#b5794a"); gr.addColorStop(1, "#1d1512"); k.circ(160, 90, 56, gr); k.circ(142, 82, 4, "#120d0b"); k.circ(178, 82, 4, "#120d0b"); k.line([[146, 112], [174, 112]], "#120d0b", 3); k.circ(160 + lx * 78, 90 + ly * 78, 7, "#ffe07a");
  } },
  hierarchy: { dur: 0, task: "Raise it until you see the price first.", p: [["s", "Difference in size", 0, 1, 0.05, 0, ""]], draw(k, t, p) {
    const s = p.s; k.box(80, 14, 160, 152, k.c.line, 8); k.text("Desk lamp", 96, 42, s > 0.4 ? k.c.mute : k.c.ink, 14 - s * 2); k.text("890 Kč", 96, 44 + 24 + s * 14, k.c.ink, 14 + s * 20, "left", 500 + Math.round(s * 2) * 100); k.text("In stock, ships tomorrow", 96, 104 + s * 4, s > 0.4 ? k.c.mute : k.c.ink, 14 - s * 3 - 2); k.rect(96, 122, 128, 28, s > 0.3 ? k.c.blue : k.c.soft, 6); k.text("Buy", 160, 141, s > 0.3 ? k.c.card : k.c.ink, 13, "center", 600);
  } },
  space: { dur: 0, task: "Find the point where the two groups become clear.", p: [["g", "Room between groups", 0, 40, 2, 2, "px"]], draw(k, t, p) {
    const y = 78 - p.g / 2; [y - 46, y + 12 + p.g].forEach((Y) => { k.rect(60, Y, 90, 9, k.c.ink, 2); lines(k, 60, Y + 17, [200, 180, 130], k.c.mute, 10); });
  } },
  contrast: { dur: 0, task: "Find the lightest grey that still passes 4.5.", p: [["l", "Text lightness", 0, 90, 1, 72, "%"]], draw(k, t, p) {
    const v = p.l / 100, lin = v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4, r = 1.05 / (lin + 0.05); k.rect(0, 0, W, H, "#fff"); k.text("Can you read this easily?", 160, 72, `hsl(0 0% ${p.l}%)`, 20, "center"); k.text("Delivery within two working days", 160, 98, `hsl(0 0% ${p.l}%)`, 13, "center"); k.text(`${r.toFixed(1)} : 1  ${r >= 4.5 ? "passes" : "fails"}`, 160, 142, r >= 4.5 ? "#1747c9" : "#c2321e", 15, "center", 700);
  } },
  leading: { dur: 0, task: "Set a comfortable value for reading a long text.", p: [["h", "Distance of lines", 0.9, 2.4, 0.05, 1, "x"]], draw(k, t, p) {
    ["When lines sit too close, the eye", "slips to the wrong one. When they are", "too far apart, the paragraph falls", "into separate strips."].forEach((s, i) => k.text(s, 40, 70 - p.h * 14 + i * 14 * p.h + 14, k.c.ink, 14));
  } },
  grid: { dur: 0, task: "Turn the mess to 0.", p: [["m", "Misalignment", 0, 1, 0.05, 0.6, ""]], draw(k, t, p) {
    for (let i = 0; i < 6; i++) k.rect(20 + i * 48, 0, 40, H, k.c.soft); [[0, 20, 6, 30], [0, 62, 2, 44], [2, 62, 2, 44], [4, 62, 2, 44], [0, 118, 4, 44], [4, 118, 2, 44]].forEach(([c, y, n, h], i) => k.rect(20 + c * 48 + Math.sin(i * 5 + 1) * 13 * p.m, y + Math.cos(i * 3) * 8 * p.m, n * 48 - 8 + Math.sin(i * 7) * 14 * p.m, h, i ? k.c.mute : k.c.blue, 4));
  } },
  elevation: { dur: 0, task: "Lift the menu above the page, but only a little.", p: [["e", "Height", 0, 30, 1, 10, ""]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#eef0f4"); lines(k, 30, 30, [250, 230, 240, 200, 250, 220, 240, 210, 250, 180, 230], "#d3d7e0", 12); k.g.save(); k.g.shadowColor = "rgba(15,20,40,.35)"; k.g.shadowBlur = p.e * 2; k.g.shadowOffsetY = p.e * 0.6; k.rect(100, 45, 120, 92, "#fff", 8); k.g.restore(); ["Rename", "Copy", "Delete"].forEach((s, i) => k.text(s, 116, 72 + i * 25, "#141a2b", 13));
  } },
  stagger: { dur: 2200, task: "Find a delay that looks lively but does not make people wait.", p: [["d", "Delay per item", 0, 250, 10, 60, "ms"]], draw(k, t, p) {
    for (let i = 0; i < 5; i++) { const u = out((t - 250 - i * p.d) / 250); k.alpha(u, () => { k.rect(70, 18 + i * 30 + (1 - u) * 10, 180, 23, k.c.soft, 5); k.rect(80, 26 + i * 30 + (1 - u) * 10, 100 - i * 9, 6, k.c.blue, 3); }); }
  } },
  spring: { dur: 2200, task: "Allow one small overshoot, no wobbling.", p: [["d", "Damping", 1, 14, 0.5, 4, ""]], draw(k, t, p) {
    const s = Math.max(0, t - 300) / 1000, w = 14, x = 1 - Math.exp(-p.d * s) * Math.cos(Math.sqrt(Math.max(0, w * w - p.d * p.d)) * s); k.line([[210, 30], [210, 150]], k.c.line, 1.5, [4, 4]); k.rect(40 + x * 130, 60, 40, 60, k.c.blue, 8);
  } },
  empty: { dur: 0, task: "Switch between 0 and 1. Which one tells you what to do?", p: [["o", "Help the user", 0, 1, 1, 1, ""]], draw(k, t, p) {
    k.box(50, 14, 220, 152, k.c.line, 8); k.text("Projects", 66, 38, k.c.ink, 14, "left", 700); if (p.o) { k.text("A project keeps files and tasks together.", 160, 86, k.c.mute, 11, "center"); k.rect(105, 102, 110, 28, k.c.blue, 6); k.text("Create project", 160, 120, k.c.card, 12, "center", 600); }
  } },
  skeleton: { dur: 3200, task: "How long is waiting pleasant? Try 300 and 2500.", p: [["ms", "Loading time", 0, 2500, 100, 1300, "ms"]], draw(k, t, p) {
    const done = t > p.ms, a = 0.55 + 0.45 * Math.sin(t / 220); [0, 1].forEach((i) => { const x = 40 + i * 125; k.box(x, 25, 112, 130, k.c.line, 8); if (done) { k.rect(x + 8, 33, 96, 62, k.c.blue, 5); k.text(i ? "Oak chair" : "Desk lamp", x + 8, 116, k.c.ink, 13, "left", 600); k.text(i ? "2 490 Kč" : "890 Kč", x + 8, 138, k.c.mute, 12); } else k.alpha(a, () => { k.rect(x + 8, 33, 96, 62, k.c.line, 5); k.rect(x + 8, 106, 74, 10, k.c.line, 3); k.rect(x + 8, 129, 46, 9, k.c.line, 3); }); });
  } },
  toast: { dur: 5000, task: "Enough time to read it, short enough not to annoy.", p: [["ms", "Visible for", 500, 4000, 250, 2500, "ms"]], draw(k, t, p) {
    k.box(30, 12, 260, 156, k.c.line, 8); lines(k, 46, 32, [150, 200, 180, 210], k.c.line, 14); const u = out((t - 400) / 200) * (1 - clamp((t - 400 - p.ms) / 200)); k.alpha(u, () => { k.rect(90, 128 + (1 - u) * 14, 140, 28, k.c.ink, 6); k.text("Invoice saved", 104, 146 + (1 - u) * 14, k.c.card, 12); k.text("Undo", 218, 146 + (1 - u) * 14, k.c.soft, 12, "right", 700); });
  } },
  modal: { dur: 0, task: "Darken the page until only the question matters.", p: [["o", "Darkening", 0, 0.9, 0.05, 0.15, ""]], draw(k, t, p) {
    k.rect(0, 0, W, H, "#fff"); lines(k, 24, 20, [200, 260, 240, 270, 220, 260, 250, 210, 260, 240, 200], "#c9cedb", 14); k.rect(0, 0, W, H, `rgba(12,16,28,${p.o})`); k.rect(75, 45, 170, 90, "#fff", 10); k.box(75, 45, 170, 90, "#c9cedb", 10, 1); k.text("Delete this project?", 160, 76, "#141a2b", 14, "center", 600); k.rect(90, 98, 66, 24, "#e7eaf1", 6); k.rect(164, 98, 66, 24, "#c2321e", 6); k.text("Cancel", 123, 114, "#141a2b", 12, "center"); k.text("Delete", 197, 114, "#fff", 12, "center");
  } },
  accordion: { dur: 0, task: "Open each question.", p: [["n", "Open item", 0, 3, 1, 1, ""]], draw(k, t, p) {
    let y = 16; ["How much is delivery?", "Can I return it?", "Do you ship abroad?"].forEach((q, i) => { const o = p.n === i + 1; k.text(q, 50, y + 18, k.c.ink, 13, "left", 600); k.text(o ? "−" : "+", 270, y + 18, k.c.blue, 16, "center", 700); if (o) lines(k, 50, y + 32, [200, 150], k.c.mute); y += o ? 64 : 34; k.line([[50, y - 4], [270, y - 4]], k.c.line, 1); });
  } },
  sticky: { dur: 5000, task: "Switch it on and off while the page scrolls.", p: [["s", "Keep the bar", 0, 1, 1, 1, ""]], draw(k, t, p) {
    const y = (1 - Math.cos((t / 5000) * 6.283)) * 70; k.g.save(); k.g.beginPath(); k.g.roundRect(90, 8, 140, 164, 10); k.g.clip(); k.rect(90, 8, 140, 164, k.c.card); for (let i = 0; i < 9; i++) k.rect(102, 48 + i * 36 - y, 116, 27, k.c.soft, 4); k.rect(90, p.s ? 8 : 8 - y, 140, 28, k.c.blue); k.text("Menu", 102, (p.s ? 8 : 8 - y) + 19, k.c.card, 12, "left", 600); k.g.restore(); k.box(90, 8, 140, 164, k.c.mute, 10);
  } },
  breakpoint: { dur: 0, task: "Drag from computer to phone. When do the columns change?", p: [["w", "Screen width", 360, 1280, 20, 1280, "px"]], draw(k, t, p) {
    const w = p.w * 0.23, n = p.w >= 1024 ? 3 : p.w >= 640 ? 2 : 1, x = 160 - w / 2, cw = (w - 8 * (n + 1)) / n, h = n === 1 ? 20 : n === 2 ? 38 : 60; k.box(x, 10, w, 160, k.c.ink, 6); for (let i = 0; i < 6; i++) k.rect(x + 8 + (i % n) * (cw + 8), 20 + Math.floor(i / n) * (h + 5), cw, h, i ? k.c.line : k.c.blue, 3);
  } },
  debounce: { dur: 3000, task: "Get it down to one request without a long wait.", p: [["w", "Wait", 0, 600, 20, 0, "ms"]], draw(k, t, p) {
    const keys = [200, 340, 520, 640, 830, 990, 1150], calls = keys.map((s, i) => [s + p.w, (keys[i + 1] ?? 1e9) - s >= p.w]).filter((c) => c[1]).map((c) => c[0]), X = (m) => 30 + m * 0.13; k.text("key presses", 30, 40, k.c.mute, 12); k.text("requests to server", 30, 108, k.c.mute, 12); k.line([[30, 70], [290, 70]], k.c.line); k.line([[30, 138], [290, 138]], k.c.line); keys.filter((m) => m < t).forEach((m) => k.rect(X(m) - 3, 54, 6, 16, k.c.ink, 2)); calls.filter((m) => m < t).forEach((m) => k.circ(X(m), 130, 6, k.c.red)); k.text(String(calls.filter((m) => m < t).length), 290, 110, k.c.red, 22, "right", 700);
  } },
  optimistic: { dur: 3000, task: "Raise the delay. Which heart would you rather press?", p: [["ms", "Server delay", 0, 2000, 100, 900, "ms"]], draw(k, t, p) {
    const heart = (x, on) => { k.g.beginPath(); k.g.moveTo(x, 112); k.g.bezierCurveTo(x - 46, 78, x - 26, 48, x, 70); k.g.bezierCurveTo(x + 26, 48, x + 46, 78, x, 112); k.g.fillStyle = on ? k.c.red : k.c.line; k.g.fill(); }; heart(95, t > 500 + p.ms); heart(225, t > 500); k.text("waits for server", 95, 142, k.c.mute, 12, "center"); k.text("shows it at once", 225, 142, k.c.mute, 12, "center"); if (t > 400 && t < 750) k.text("click", 160, 34, k.c.ink, 13, "center", 700);
  } },
  shift: { dur: 2600, task: "Switch 0 and 1. Watch where the link goes.", p: [["r", "Reserve room", 0, 1, 1, 0, ""]], draw(k, t, p) {
    const l = t > 1100, y = p.r || l ? 70 : 0; lines(k, 60, 16, [180, 140], k.c.mute); if (l) k.rect(60, 42, 200, 62, k.c.blue, 5); else if (p.r) k.box(60, 42, 200, 62, k.c.line, 5); k.text("Read the article", 60, 58 + y, k.c.red, 14, "left", 700); lines(k, 60, 70 + y, [200, 170, 190], k.c.line);
  } },
  queue: { dur: 0, task: "How many helpers keep the line from growing?", p: [["w", "Workers", 1, 6, 1, 2, ""], ["a", "New tasks", 1, 12, 1, 8, "/s"]], draw(k, t, p) {
    const back = Math.max(0, (p.a - p.w * 2) * 10); for (let i = 0; i < Math.min(48, back); i++) k.rect(200 - (i % 12) * 15, 50 + Math.floor(i / 12) * 18, 11, 13, k.c.red, 2); for (let i = 0; i < p.w; i++) k.rect(230 + (i % 2) * 34, 50 + Math.floor(i / 2) * 30, 26, 22, k.c.blue, 4); k.text(back ? `${back} tasks waiting after 10 s` : "Nothing waits", 35, 30, back ? k.c.red : k.c.blue, 13, "left", 600); k.text("each worker does 2 per second", 35, 160, k.c.mute, 11);
  } },
  backoff: { dur: 0, task: "Make the gaps grow, so the other side can recover.", p: [["f", "Gap grows by", 1, 3, 0.25, 1, "x"]], draw(k, t, p) {
    let x = 30, g = 14; k.line([[30, 100], [290, 100]], k.c.line); for (let i = 0; i < 20 && x <= 290; i++) { k.line([[x, 100], [x, 66]], k.c.red, 4); x += g; g *= p.f; } k.text("attempts", 30, 50, k.c.mute, 12); k.text("time", 290, 122, k.c.mute, 12, "right");
  } },
  rate: { dur: 0, task: "Set a limit that stops the flood but not the normal user.", p: [["l", "Allowed per minute", 10, 200, 10, 200, ""]], draw(k, t, p) {
    [["Normal user", 40], ["Busy office", 90], ["Broken script", 200]].forEach(([n, v], i) => { const y = 30 + i * 46, ok = Math.min(v, p.l); k.text(n, 30, y, k.c.ink, 12); k.rect(30, y + 7, v * 1.25, 14, k.c.red, 3); k.rect(30, y + 7, ok * 1.25, 14, k.c.blue, 3); }); k.line([[30 + p.l * 1.25, 18], [30 + p.l * 1.25, 160]], k.c.ink, 1.5, [4, 4]); k.text("red is refused", 290, 172, k.c.mute, 11, "right");
  } },
  cache: { dur: 0, task: "From how many percent does it really feel fast?", p: [["h", "Answered from the copy", 0, 100, 5, 0, "%"]], draw(k, t, p) {
    const avg = (p.h / 100) * 5 + (1 - p.h / 100) * 400; for (let i = 0; i < 20; i++) { const hit = i < p.h / 5; k.rect(40 + i * 12, hit ? 117 : 50, 8, hit ? 3 : 70, hit ? k.c.blue : k.c.red, 1); } k.text(`Average wait ${Math.round(avg)} ms`, 40, 32, k.c.ink, 14, "left", 700); k.text("20 visitors, height is the waiting time", 40, 142, k.c.mute, 11);
  } },
  race: { dur: 5000, task: "Switch on the protection and watch the last ticket.", p: [["l", "Protection", 0, 1, 1, 0, ""]], draw(k, t, p) {
    const s = t / 1000; k.text("Tickets left: " + (p.l ? (s > 1.8 ? 0 : 1) : s > 3 ? -1 : s > 2.4 ? 0 : 1), 160, 28, k.c.ink, 15, "center", 700); const row = (x, name, ev) => { k.text(name, x, 58, k.c.mute, 12); ev.filter((e) => s > e[0]).forEach((e, i) => k.text(e[1], x, 82 + i * 22, e[2] ?? k.c.ink, 12, "left", 600)); }; row(40, "Anna", p.l ? [[0.6, "Take if any left"], [1.8, "Bought", k.c.blue]] : [[0.6, "Any left? Yes"], [2.4, "Bought", k.c.blue]]); row(190, "Ben", p.l ? [[1.2, "Take if any left"], [2.6, "Sold out", k.c.blue]] : [[1.2, "Any left? Yes"], [3, "Bought too!", k.c.red]]);
  } },
  index: { dur: 0, task: "Raise the rows and compare how the two numbers grow.", p: [["e", "Rows (10 to the power)", 2, 8, 1, 4, ""]], draw(k, t, p) {
    const n = 10 ** p.e, m = Math.ceil(Math.log2(n)); k.text("Reads everything", 30, 46, k.c.mute, 12); k.rect(30, 54, 32.5 * p.e, 20, k.c.red, 4); k.text(`${n.toLocaleString("en")} rows`, 30, 92, k.c.red, 13, "left", 700); k.text("Looks it up in a sorted list", 30, 124, k.c.mute, 12); k.rect(30, 132, 32.5 * Math.log10(m), 20, k.c.blue, 4); k.text(`about ${m} steps`, 40 + 32.5 * Math.log10(m), 147, k.c.blue, 13, "left", 700); k.text("bars on a logarithmic scale", 290, 174, k.c.mute, 10, "right");
  } },
  nplus1: { dur: 0, task: "Show 100 orders and compare the number of questions to the database.", p: [["n", "Orders on page", 1, 100, 1, 20, ""]], draw(k, t, p) {
    k.text(`One by one: ${p.n + 1} queries`, 30, 28, k.c.red, 13, "left", 700); for (let i = 0; i <= p.n; i++) k.rect(30 + (i % 34) * 7.7, 38 + Math.floor(i / 34) * 17, 5, 13, k.c.red, 1); k.text("Together: 2 queries", 30, 122, k.c.blue, 13, "left", 700); [0, 1].forEach((i) => k.rect(30 + i * 7.7, 132, 5, 13, k.c.blue, 1));
  } },
  p95: { dur: 0, task: "Add a few extreme values. Which line moves, and which stays?", p: [["n", "Extreme values", 0, 15, 1, 6, "%"]], draw(k, t, p) {
    const v = Array.from({ length: 100 }, (_, i) => (i >= 100 - p.n ? 900 : 100 + ((i * 37) % 60))).sort((a, b) => a - b), avg = v.reduce((a, b) => a + b) / 100, X = (m) => 30 + m * 0.27; k.line([[30, 130], [295, 130]], k.c.line); v.forEach((m, i) => k.circ(X(m), 125 - (i % 12) * 5, 2.2, k.c.mute)); [[v[49], "middle", 28, k.c.blue], [avg, "average", 44, k.c.ink], [v[94], "95 of 100 are below", 60, k.c.red]].forEach(([m, s, y, c]) => { k.line([[X(m), y - 8], [X(m), 130]], c, 1.5); const r = m > 500; k.text(s, X(m) + (r ? -6 : 6), y, c, 11, r ? "right" : "left", 600); });
  } },
};

/** Mount a demo. Returns a stop function. Sliders are shown only when `controls` is true. */
export function mount(root, id, { controls = true, label = "Demo" } = {}) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, d = DEMOS[id], p = Object.fromEntries(d.p.map((x) => [x[0], x[5]]));
  root.innerHTML = `<canvas role="img" aria-label="${label}"></canvas>${d.dur ? `<button class="demo-play" type="button"></button>` : ""}${controls ? `<p class="demo-task">${d.task}${d.dur && still ? " Press Play to see it move." : ""}</p>${d.p.map(([key, name, min, max, step, val]) => `<label class="slider"><span>${name}</span><input type="range" data-k="${key}" min="${min}" max="${max}" step="${step}" value="${val}"><output></output></label>`).join("")}` : ""}`;
  const cv = root.querySelector("canvas"), g = cv.getContext("2d"), btn = root.querySelector(".demo-play");
  let raf = 0, last = 0, t = 0, playing = !!d.dur && !still;
  const colors = () => { const s = getComputedStyle(root); return Object.fromEntries(["ink", "mute", "line", "soft", "card", "blue", "red"].map((n) => [n, s.getPropertyValue(`--${n}`).trim()])); };
  const paint = () => {
    const s = (cv.clientWidth / W) * devicePixelRatio, w = Math.round(W * s), h = Math.round(H * s); if (!w) return;
    if (cv.width !== w) { cv.width = w; cv.height = h; } g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); g.save(); d.draw(kit(g, colors()), t, p); g.restore();
  };
  const loop = (now) => { t = (t + Math.min(50, now - (last || now))) % d.dur; last = now; paint(); if (playing) raf = requestAnimationFrame(loop); };
  const sync = () => { if (btn) btn.textContent = playing ? "Pause" : "Play"; cancelAnimationFrame(raf); last = 0; if (playing) raf = requestAnimationFrame(loop); else paint(); };
  btn?.addEventListener("click", () => { playing = !playing; sync(); });
  root.querySelectorAll("input").forEach((el) => { const unit = d.p.find((x) => x[0] === el.dataset.k)[6], show = () => { el.nextElementSibling.textContent = `${el.value}${unit && unit !== "°" && unit !== "%" && unit !== "x" ? " " : ""}${unit}`; }; show(); el.addEventListener("input", () => { p[el.dataset.k] = Number(el.value); show(); if (!playing) paint(); }); });
  const ro = new ResizeObserver(paint), dark = matchMedia("(prefers-color-scheme: dark)"); ro.observe(cv); dark.addEventListener("change", paint);
  document.fonts?.ready.then(paint); sync();
  return () => { playing = false; cancelAnimationFrame(raf); ro.disconnect(); dark.removeEventListener("change", paint); };
}
