/* =====================================================================
   Room Rush landing page: motion.
   Markup: src/components/pages/RoomRushLandingPage.astro · copy: src/room-rush/dict.ts
   Motion on, any screen (html.rr-story): the room, the remote, the beat and the finale are pinned
   and follow the scroll, phones included. Desktop adds Lenis and pins the workout row and the
   worlds too (html.rr-pinned). Reduced motion or low-end devices: the stacked page, still frames.
   The 3D world (room, track, lanes, skeleton) is never mirrored for Hebrew; only text layout is.
   ===================================================================== */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
/* Phones: the address bar showing and hiding must not re-measure every pin. */
ScrollTrigger.config({ ignoreMobileResize: true });

type Frame = number[];
type Pose = { landmarks: number[]; edges: [number, number][]; fps: number; seq: Record<'stand' | 'squat' | 'step' | 'jump', Frame[]> };
type Ob = { z: number; lane: number; type: 'low' | 'beam' | 'tower' };
type TrackState = {
  travel: number; runnerX: number; lift: number; crouch: number; runner: number;
  obstacles: Ob[]; coins: { z: number; lane: number }[]; lanesGlow: number; ticks: boolean; hitPulse: number;
  /* where in the jump clip the runner is (0..1), or -1 when it is not jumping */
  jumpT: number;
};

const root = document.documentElement;
const CONFIG = JSON.parse(document.getElementById('rr-config')?.textContent || '{}');
const mq = (q: string) => matchMedia(q).matches;
const reducedMotion = () => root.dataset.motion === 'reduced';
const desktop = () => mq('(min-width: 900px)') && mq('(hover: hover)') && mq('(min-height: 560px)');
/* Text direction only: +1 for English, -1 for Hebrew. The world itself never uses it. */
const textDir = () => (root.dir === 'rtl' ? -1 : 1);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const out = (t: number) => 1 - Math.pow(1 - t, 3);
/* fade in over [a,b], out over [c,d] */
const window4 = (p: number, a: number, b: number, c: number, d: number) => out(seg(p, a, b)) * (1 - inOut(seg(p, c, d)));

/* ---------- palette (game tokens, docs/design-system.md) ---------- */
const C = {
  ink: '#0b2530', deep: '#071a22', gold: '#ffd23f', teal: '#22c3b0', coral: '#ff6b4a', text: '#f5f1e8',
  pip: '#06141a', lane: '#b67cff', skin: '#c98a62', hair: '#2a1a14', shirt: '#7b44e8', shorts: '#2b2f45', shoe: '#ff6b4a',
};
const SKY: [number, string][] = [[0, '#123056'], [0.22, '#3c5f8a'], [0.36, '#d9795f'], [0.44, '#f4a865'], [0.52, '#ffd89a'], [1, '#ffd89a']];

/* ---------- pose recording (public/room-rush/pose.json) ---------- */
let POSE: Pose | null = null;
const poseReady = fetch('/room-rush/pose.json').then((r) => r.json()).then((p: Pose) => (POSE = p)).catch(() => null);
const frameAt = (name: keyof Pose['seq'], u: number): Frame | null => {
  if (!POSE) return null;
  const s = POSE.seq[name];
  return s[Math.round(clamp(u) * (s.length - 1))];
};
const standLoop = (t: number) => {
  if (!POSE) return null;
  const s = POSE.seq.stand; const n = s.length;
  const i = Math.floor(t * POSE.fps) % (2 * n - 2); // ping-pong, so the loop has no jump
  return s[i < n ? i : 2 * n - 2 - i];
};
/* hip centre of a frame (landmark slots 7 and 8 are the hips) */
const hipOf = (f: Frame) => ({ x: (f[14] + f[16]) / 2, y: (f[15] + f[17]) / 2 });

/* ---------- the game's runner (Richie), rendered from behind by the game's own model and clips
   (room-rush repo: Editor/RunnerSprites.cs): a run cycle, a jump and a squat on one sheet ---------- */
type SpriteMeta = { cell: [number, number]; columns: number; run: [number, number]; jump: [number, number]; squat: [number, number] };
let SPRITE: { img: HTMLImageElement; meta: SpriteMeta } | null = null;
fetch('/room-rush/runner-sprites.json').then((r) => r.json()).then((meta: SpriteMeta) => {
  const img = new Image(); img.decoding = 'async';
  img.onload = () => (SPRITE = { img, meta });
  img.src = '/room-rush/runner-sprites-richie.webp';
}).catch(() => null);
/* In a sprite cell the feet stand at this height, and the runner is this tall (fractions of the cell). */
const SPRITE_FEET = 0.83; const SPRITE_BODY = 0.66;

/* ---------- canvas helpers ---------- */
function fit(canvas: HTMLCanvasElement, maxDpr = 1.5) {
  // Layout size, not getBoundingClientRect: the stage scales the track's wrapper down onto the TV,
  // and a canvas sized to that scaled box would be stretched and blurred once the dive ends.
  const dpr = Math.min(devicePixelRatio || 1, maxDpr);
  const w = Math.max(1, Math.round(canvas.offsetWidth * dpr)); const h = Math.max(1, Math.round(canvas.offsetHeight * dpr));
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  return { w, h, dpr };
}

function drawSkeleton(ctx: CanvasRenderingContext2D, f: Frame, map: (x: number, y: number) => [number, number], lw: number, color = C.gold) {
  if (!POSE) return;
  ctx.lineCap = 'round'; ctx.strokeStyle = color; ctx.lineWidth = lw;
  ctx.beginPath();
  for (const [a, b] of POSE.edges) {
    const [x1, y1] = map(f[a * 2], f[a * 2 + 1]); const [x2, y2] = map(f[b * 2], f[b * 2 + 1]);
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  }
  ctx.stroke();
  ctx.fillStyle = color;
  for (let i = 0; i < POSE.landmarks.length; i++) {
    const [x, y] = map(f[i * 2], f[i * 2 + 1]);
    ctx.beginPath(); ctx.arc(x, y, lw * (i === 0 ? 1.6 : 0.9), 0, Math.PI * 2); ctx.fill();
  }
}

function drawPip(canvas: HTMLCanvasElement, f: Frame | null) {
  const { w, h } = fit(canvas, 2);
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = C.pip; ctx.fillRect(0, 0, w, h);
  if (!f) return;
  const unit = h * 0.25;
  drawSkeleton(ctx, f, (x, y) => [w / 2 + x * unit, h * 0.46 + y * unit], Math.max(2, h * 0.022));
}

/* ---------- the track: a pseudo-3D runner lane, drawn in 2D ---------- */
const Z0 = 1; const ZFAR = 42; const RUNNER_Z = 1.5;
class Track {
  canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; w = 1; h = 1; towers: number[][] = [];
  /* where the vanishing point sits across the canvas (0..1): framing only, the world is never mirrored */
  cx = 0.5;
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d')!;
    let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 26; i++) this.towers.push([rnd(), 0.05 + rnd() * 0.16, 0.02 + rnd() * 0.035]);
  }
  resize() { const r = fit(this.canvas); this.w = r.w; this.h = r.h; }
  proj(X: number, z: number) {
    const hor = this.h * 0.44; const s = Z0 / (z + Z0);
    const half = Math.max(this.w * 0.46, this.h * 0.3); // a phone held upright still gets a wide road
    return { x: this.w * this.cx + X * (half / 1.5) * s, y: hor + (this.h - hor) * s, s, u: (half / 1.5) * s };
  }
  draw(st: TrackState) {
    const { ctx, w, h } = this; const hor = h * 0.44;
    // sky
    const g = ctx.createLinearGradient(0, 0, 0, hor);
    for (const [o, c] of SKY) g.addColorStop(o, c);
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, hor + 1);
    // sun with retro slices
    const sr = h * 0.2; const sx = w * this.cx; const sy = hor + h * 0.01;
    const sg = ctx.createLinearGradient(0, sy - sr, 0, sy);
    sg.addColorStop(0, '#fff1b8'); sg.addColorStop(1, '#ff8a5c');
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, hor); ctx.clip();
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, sr, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#f4a865';
    for (let i = 1; i < 6; i++) ctx.fillRect(sx - sr, sy - sr * 0.12 * i * 0.9 - i * 2, sr * 2, Math.max(1, i * 0.9 * (h / 700)));
    // skyline
    ctx.fillStyle = 'rgba(46, 24, 78, 0.92)';
    for (const [x, th, tw] of this.towers) { const X = x < 0.5 ? x * 0.62 - 0.1 : 0.48 + x * 0.62; ctx.fillRect(X * w, hor - th * h, tw * w, th * h + 2); }
    ctx.restore();
    // ground
    const gg = ctx.createLinearGradient(0, hor, 0, h);
    gg.addColorStop(0, '#1d1640'); gg.addColorStop(1, C.deep);
    ctx.fillStyle = gg; ctx.fillRect(0, hor, w, h - hor);
    // road
    const a = this.proj(-1.5, ZFAR), b = this.proj(1.5, ZFAR), c = this.proj(1.5, 0), d = this.proj(-1.5, 0);
    const rg = ctx.createLinearGradient(0, hor, 0, h);
    rg.addColorStop(0, '#24184a'); rg.addColorStop(1, '#0f1d33');
    ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(c.x + w, c.y + h * 0.2); ctx.lineTo(d.x - w, d.y + h * 0.2); ctx.closePath(); ctx.fill();
    // cross stripes scroll with travel
    ctx.strokeStyle = 'rgba(182, 124, 255, 0.22)'; ctx.lineWidth = Math.max(1, h / 500);
    const off = st.travel % 2;
    ctx.beginPath();
    for (let z = 2 - off; z < ZFAR; z += 2) { const l = this.proj(-1.5, z), r = this.proj(1.5, z); ctx.moveTo(l.x, l.y); ctx.lineTo(r.x, r.y); }
    ctx.stroke();
    // beat ticks: brighter bars, one per beat
    if (st.ticks) {
      const toff = st.travel % 3;
      for (let z = 3 - toff; z < ZFAR * 0.6; z += 3) {
        const l = this.proj(-1.5, z), r = this.proj(1.5, z);
        ctx.strokeStyle = `rgba(255, 210, 63, ${0.55 * (1 - z / (ZFAR * 0.6))})`; ctx.lineWidth = Math.max(2, 6 * l.s);
        ctx.beginPath(); ctx.moveTo(l.x, l.y); ctx.lineTo(r.x, r.y); ctx.stroke();
      }
      const hl = this.proj(-1.5, RUNNER_Z), hr = this.proj(1.5, RUNNER_Z);
      ctx.strokeStyle = `rgba(34, 195, 176, ${0.5 + 0.5 * st.hitPulse})`; ctx.lineWidth = 3 + 6 * st.hitPulse;
      ctx.beginPath(); ctx.moveTo(hl.x, hl.y); ctx.lineTo(hr.x, hr.y); ctx.stroke();
    }
    // lane lines (neon), brighter when lanesGlow
    for (const X of [-1.5, -0.5, 0.5, 1.5]) {
      const f = this.proj(X, ZFAR), n = this.proj(X, 0);
      const edge = Math.abs(X) > 1;
      const glow = edge ? 0.9 : 0.5 + 0.5 * st.lanesGlow;
      ctx.strokeStyle = `rgba(182, 124, 255, ${0.25 * glow})`; ctx.lineWidth = (edge ? 14 : 10) * (h / 800) * (1 + st.lanesGlow);
      ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(n.x, n.y); ctx.stroke();
      ctx.strokeStyle = edge ? '#d7b4ff' : `rgba(215, 180, 255, ${glow})`; ctx.lineWidth = (edge ? 3 : 2) * (h / 800);
      ctx.beginPath(); ctx.moveTo(f.x, f.y); ctx.lineTo(n.x, n.y); ctx.stroke();
    }
    // things on the track, far to near
    const items: { z: number; draw: () => void }[] = [];
    for (const o of st.obstacles) if (o.z > -0.4 && o.z < ZFAR) items.push({ z: o.z, draw: () => this.obstacle(o) });
    // a coin that reaches the runner is collected, so none ever flies past the camera
    for (const k of st.coins) if (k.z > RUNNER_Z + 0.15 && k.z < ZFAR) items.push({ z: k.z, draw: () => this.coin(k, st.travel) });
    if (st.runner > 0) items.push({ z: RUNNER_Z, draw: () => this.runnerFig(st) });
    items.sort((p, q) => q.z - p.z).forEach((i) => i.draw());
  }
  obstacle(o: Ob) {
    const { ctx } = this; const p = this.proj(o.lane, Math.max(o.z, 0.01)); const u = p.u;
    const fade = clamp((ZFAR - o.z) / 8) * clamp((o.z - (RUNNER_Z - 1.1)) / 0.7); // gone once it has passed the runner
    ctx.globalAlpha = fade;
    if (o.type === 'low') { // equalizer bars: jump over
      const hs = [0.32, 0.5, 0.4, 0.58, 0.36, 0.48];
      const bw = (0.9 * u) / hs.length;
      hs.forEach((hh, i) => {
        const x = p.x - 0.45 * u + i * bw;
        ctx.fillStyle = C.coral; ctx.fillRect(x + bw * 0.12, p.y - hh * u, bw * 0.76, hh * u);
        ctx.fillStyle = '#ffd0c2'; ctx.fillRect(x + bw * 0.12, p.y - hh * u, bw * 0.76, Math.max(1, 0.05 * u));
      });
    } else if (o.type === 'beam') { // a sound-wave beam at head height: squat under it
      const y = p.y - 1.05 * u;
      ctx.fillStyle = 'rgba(255, 107, 74, 0.35)'; ctx.fillRect(p.x - 0.55 * u, y - 0.12 * u, 1.1 * u, 0.24 * u);
      ctx.strokeStyle = C.coral; ctx.lineWidth = Math.max(2, 0.06 * u); ctx.beginPath();
      for (let i = 0; i <= 24; i++) { const t = i / 24; const x = p.x - 0.55 * u + t * 1.1 * u; const yy = y + Math.sin(t * Math.PI * 6) * 0.06 * u; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
      ctx.stroke();
      ctx.fillStyle = '#7a3a2c'; ctx.fillRect(p.x - 0.58 * u, y, 0.05 * u, 1.05 * u); ctx.fillRect(p.x + 0.53 * u, y, 0.05 * u, 1.05 * u);
    } else { // a speaker tower: step around it
      const bw = 0.8 * u, bh = 1.9 * u;
      ctx.fillStyle = '#5a2232'; ctx.fillRect(p.x - bw / 2, p.y - bh, bw, bh);
      ctx.fillStyle = C.coral; ctx.fillRect(p.x - bw / 2, p.y - bh, bw, Math.max(2, 0.08 * u));
      ctx.fillStyle = '#2a0f18';
      for (const [yy, rr] of [[0.35, 0.22], [0.95, 0.3], [1.5, 0.22]]) { ctx.beginPath(); ctx.arc(p.x, p.y - bh + yy * u, rr * u, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = C.coral; ctx.lineWidth = Math.max(1, 0.03 * u);
      for (const [yy, rr] of [[0.35, 0.22], [0.95, 0.3], [1.5, 0.22]]) { ctx.beginPath(); ctx.arc(p.x, p.y - bh + yy * u, rr * u, 0, Math.PI * 2); ctx.stroke(); }
    }
    ctx.globalAlpha = 1;
  }
  coin(k: { z: number; lane: number }, travel: number) {
    const { ctx } = this; const p = this.proj(k.lane, k.z); const r = 0.16 * p.u;
    const y = p.y - 0.55 * p.u + Math.sin(travel * 2 + k.z) * 0.05 * p.u;
    const sx = Math.abs(Math.cos(travel * 1.5 + k.z));
    ctx.fillStyle = '#b8860b'; ctx.beginPath(); ctx.ellipse(p.x, y, r * Math.max(0.25, sx), r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(p.x, y, r * Math.max(0.2, sx) * 0.82, r * 0.82, 0, 0, Math.PI * 2); ctx.fill();
  }
  runnerFig(st: TrackState) {
    if (SPRITE) return this.runnerSprite(st);
    this.runnerDrawn(st);
  }
  runnerSprite(st: TrackState) {
    const { ctx } = this; const { img, meta } = SPRITE!; const p = this.proj(st.runnerX, RUNNER_Z);
    let i: number;
    if (st.jumpT >= 0) i = meta.jump[0] + Math.round(clamp(st.jumpT) * (meta.jump[1] - 1));
    else if (st.crouch > 0.04) i = meta.squat[0] + Math.round(clamp(st.crouch) * (meta.squat[1] - 1));
    else i = meta.run[0] + (Math.floor(st.travel * 2.6) % meta.run[1] + meta.run[1]) % meta.run[1];
    const [cw, chh] = meta.cell; const sx = (i % meta.columns) * cw; const sy = Math.floor(i / meta.columns) * chh;
    const h = ((this.h > this.w ? 1.9 : 1.45) * p.u) / SPRITE_BODY; const w = (h * cw) / chh; // larger on an upright phone
    const lift = st.lift * p.u * 0.9;
    ctx.globalAlpha = st.runner;
    ctx.fillStyle = `rgba(0,0,0,${0.35 / (1 + st.lift * 2)})`; ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.32 * p.u, 0.07 * p.u, 0, 0, Math.PI * 2); ctx.fill();
    ctx.drawImage(img, sx, sy, cw, chh, p.x - w / 2, p.y - h * SPRITE_FEET - lift, w, h);
    ctx.globalAlpha = 1;
  }
  /* Drawn stand-in, used only until the runner's sprite sheet has loaded. */
  runnerDrawn(st: TrackState) {
    const { ctx } = this; const p = this.proj(st.runnerX, RUNNER_Z); const u = p.u * 0.9;
    ctx.globalAlpha = st.runner;
    const ph = st.travel * 2.2; const sw = Math.sin(ph); const air = st.lift > 0.05;
    const legL = 0.42 * u * (1 - st.crouch * 0.42);
    const hipY = p.y - legL * 2 - st.lift * u * 0.9; const hipX = p.x;
    // shadow
    ctx.fillStyle = `rgba(0,0,0,${0.35 / (1 + st.lift * 2)})`; ctx.beginPath(); ctx.ellipse(p.x, p.y, 0.32 * u, 0.07 * u, 0, 0, Math.PI * 2); ctx.fill();
    const limb = (x1: number, y1: number, x2: number, y2: number, col: string, wdt: number) => { ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
    // legs (run cycle; tucked in the air, folded in a squat)
    for (const side of [-1, 1]) {
      const s = air ? 0.4 : sw * side;
      const kx = hipX + side * 0.1 * u; const ky = hipY + legL * (air ? 0.7 : 1) - Math.max(0, s) * 0.12 * u;
      const fx = kx + side * 0.02 * u; const fy = air ? ky + legL * 0.6 : Math.min(p.y, ky + legL + Math.min(0, s) * 0.18 * u);
      limb(hipX + side * 0.09 * u, hipY, kx, ky, C.skin, 0.13 * u);
      limb(kx, ky, fx, fy, C.skin, 0.11 * u);
      ctx.fillStyle = C.shoe; ctx.beginPath(); ctx.ellipse(fx, fy, 0.08 * u, 0.05 * u, 0, 0, Math.PI * 2); ctx.fill();
    }
    // shorts, torso, arms, head
    ctx.fillStyle = C.shorts; ctx.beginPath(); ctx.roundRect(hipX - 0.2 * u, hipY - 0.1 * u, 0.4 * u, 0.24 * u, 0.05 * u); ctx.fill();
    const shY = hipY - 0.58 * u * (1 - st.crouch * 0.12);
    for (const side of [-1, 1]) {
      const a = air ? -0.9 : -sw * side * 0.6;
      const ex = hipX + side * 0.3 * u; const ey = shY + 0.2 * u + a * 0.1 * u;
      limb(hipX + side * 0.2 * u, shY + 0.05 * u, ex, ey, C.skin, 0.1 * u);
      limb(ex, ey, ex + side * 0.04 * u, ey + (air ? -0.22 : 0.2) * u, C.skin, 0.09 * u);
    }
    ctx.fillStyle = C.shirt; ctx.beginPath(); ctx.roundRect(hipX - 0.22 * u, shY, 0.44 * u, hipY - shY + 0.02 * u, 0.1 * u); ctx.fill();
    ctx.fillStyle = C.skin; ctx.beginPath(); ctx.arc(hipX, shY - 0.14 * u, 0.13 * u, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = C.hair; ctx.beginPath(); ctx.arc(hipX, shY - 0.16 * u, 0.13 * u, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
    ctx.globalAlpha = 1;
  }
}
const emptyState = (): TrackState => ({ travel: 0, runnerX: 0, lift: 0, crouch: 0, runner: 0, obstacles: [], coins: [], lanesGlow: 0, ticks: false, hitPulse: 0, jumpT: -1 });

/* ---------- the "body is the remote" script (scene 5): one progress 0..1 drives everything ---------- */
const MOVES = [
  { key: 'jump', seq: 'jump', type: 'low', lane: 0, a: 0.04, b: 0.34, f0: 0.45, f1: 0.75 },
  { key: 'squat', seq: 'squat', type: 'beam', lane: 0, a: 0.34, b: 0.64, f0: 0.3, f1: 0.85 },
  { key: 'step', seq: 'step', type: 'tower', lane: 0, a: 0.64, b: 0.94, f0: 0.35, f1: 0.95 },
] as const;
const ARRIVE = 0.57; // the obstacle reaches the runner at this point of its move
function remoteAt(p: number, t: number) {
  const st = emptyState(); st.runner = 1; st.travel = p * 70;
  let frame: Frame | null = null; let active = -1; const done: boolean[] = [];
  MOVES.forEach((m, i) => {
    const u = seg(p, m.a, m.b);
    st.obstacles.push({ type: m.type, lane: m.lane, z: lerp(16, RUNNER_Z, u / ARRIVE) });
    done[i] = u > ARRIVE + 0.08;
    if (p >= m.a && p < m.b) {
      active = i;
      const fu = seg(u, m.f0, m.f1);
      if (u > m.f0 && u < m.f1) { frame = frameAt(m.seq, fu); if (m.key === 'jump') st.jumpT = fu; }
    }
  });
  if (!frame) frame = standLoop(t);
  if (frame && POSE) {
    const stand = POSE.seq.stand[0]; const h0 = hipOf(stand); const h = hipOf(frame);
    const dy = h.y - h0.y; const dx = h.x - h0.x;
    st.lift = clamp(-dy * 1.6, 0, 1.2);      // hip up: the runner leaves the ground
    st.crouch = clamp(dy * 1.4, 0, 1);       // hip down: the runner ducks
    st.runnerX = clamp(dx / 0.45, -1, 1);    // hip sideways: the runner changes lane
  }
  for (let i = 0; i < 9; i++) st.coins.push({ z: 3 + i * 4.5 - (st.travel % 4.5), lane: [1, 1, -1, -1, 0, 1, -1, 0, 1][i] });
  return { st, frame, active, done };
}

/* ---------- registry: everything a build creates, so a rebuild can undo it ---------- */
let ctx: gsap.Context | null = null;
/* Scene triggers by name: lets the QA script jump to a point of a scene (window.__rr.go). */
const TRIGGERS: Record<string, ScrollTrigger> = {};
(window as any).__rr = { go: (name: string, p: number) => { const t = TRIGGERS[name]; if (t) scrollTo(0, t.start + p * (t.end - t.start)); return !!t; } };
let lenis: Lenis | null = null;
const cleanups: (() => void)[] = [];
const loops = new Set<(t: number, dt: number) => void>();
let last = performance.now();
function tick(now: number) {
  const t = now / 1000; const dt = Math.min(0.05, (now - last) / 1000); last = now;
  loops.forEach((f) => f(t, dt));
  requestAnimationFrame(tick);
}
/* Run a draw loop only while its element is on screen. */
function loopWhileVisible(el: Element, f: (t: number, dt: number) => void) {
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? loops.add(f) : loops.delete(f)), { rootMargin: '100px' });
  io.observe(el);
  cleanups.push(() => { io.disconnect(); loops.delete(f); });
}

/* ---------- scene: the stage (1–4) ---------- */
const TV = { x0: 0.344, y0: 0.216, x1: 0.653, y1: 0.529 };
function geometry() {
  const vw = innerWidth, vh = innerHeight;
  const Ww = Math.max(vw, (vh * 16) / 9), Wh = (Ww * 9) / 16;
  const ox = (vw - Ww) / 2, oy = (vh - Wh) / 2;
  const lc = { x: Ww * (TV.x0 + TV.x1) / 2, y: Wh * (TV.y0 + TV.y1) / 2 };
  const tw = Ww * (TV.x1 - TV.x0), th = Wh * (TV.y1 - TV.y0);
  const S = Math.max(vw / tw, vh / th) * 1.03;
  return { vw, vh, Ww, Wh, ox, oy, lc, tw, th, S };
}
/* e = 0: the whole room; e = 1: the TV screen fills the viewport. */
function placeDive(world: HTMLElement, wrap: HTMLElement, e: number) {
  const g = geometry();
  const sc = Math.exp(lerp(0, Math.log(g.S), e));
  const c0 = { x: g.ox + g.lc.x, y: g.oy + g.lc.y };
  const cx = lerp(c0.x, g.vw / 2, e), cy = lerp(c0.y, g.vh / 2, e);
  const tx = cx - sc * g.lc.x, ty = cy - sc * g.lc.y;
  world.style.width = `${g.Ww}px`; world.style.height = `${g.Wh}px`;
  wrap.style.width = `${g.vw}px`; wrap.style.height = `${g.vh}px`;
  world.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`;
  // The track sits on the TV screen, then settles on the viewport by the end of the dive. Following the
  // screen all the way would stretch it on a phone held upright, where the screen's shape is far wider.
  const b = inOut(seg(e, 0.8, 1));
  const rx = lerp(tx + sc * g.Ww * TV.x0, 0, b), ry = lerp(ty + sc * g.Wh * TV.y0, 0, b);
  const rw = lerp(sc * g.tw, g.vw, b), rh = lerp(sc * g.th, g.vh, b);
  wrap.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${rw / g.vw}, ${rh / g.vh})`;
}

function buildRoomSkeleton(svg: SVGSVGElement) {
  if (!POSE || svg.childElementCount) return;
  const ns = 'http://www.w3.org/2000/svg';
  POSE.edges.forEach(() => { const l = document.createElementNS(ns, 'line'); l.setAttribute('pathLength', '1'); l.style.strokeDasharray = '1'; l.style.strokeDashoffset = '1'; svg.appendChild(l); });
  POSE.landmarks.forEach((_, i) => { const c = document.createElementNS(ns, 'circle'); c.setAttribute('r', i === 0 ? '9' : '6'); c.style.opacity = '0'; svg.appendChild(c); });
}
/* The player in room-2.webp: hip centre and torso length in image pixels (1376 x 768), measured
   from the picture. Seen from behind, so x is flipped relative to the camera's view. */
const ROOM_PLAYER = { hx: 818, hy: 486, unit: 205 };
function poseRoomSkeleton(svg: SVGSVGElement, f: Frame, draw: number) {
  if (!POSE) return;
  const P = (i: number) => [ROOM_PLAYER.hx - f[i * 2] * ROOM_PLAYER.unit, ROOM_PLAYER.hy + f[i * 2 + 1] * ROOM_PLAYER.unit];
  const lines = svg.querySelectorAll('line'); const dots = svg.querySelectorAll('circle');
  if (lines.length < POSE.edges.length || dots.length < POSE.landmarks.length) return;
  POSE.edges.forEach(([a, b], i) => {
    const [x1, y1] = P(a), [x2, y2] = P(b); const l = lines[i];
    l.setAttribute('x1', `${x1}`); l.setAttribute('y1', `${y1}`); l.setAttribute('x2', `${x2}`); l.setAttribute('y2', `${y2}`);
    l.style.strokeDashoffset = `${1 - seg(draw, 0.3 + i * 0.04, 0.55 + i * 0.04)}`;
  });
  POSE.landmarks.forEach((_, i) => {
    const [x, y] = P(i); const c = dots[i];
    c.setAttribute('cx', `${x}`); c.setAttribute('cy', `${y}`);
    c.style.opacity = `${seg(draw, i * 0.03, 0.2 + i * 0.03)}`;
  });
}

function sceneStage(section: HTMLElement) {
  const pin = section.querySelector<HTMLElement>('[data-pin]')!;
  const world = section.querySelector<HTMLElement>('[data-world]')!;
  const wrap = section.querySelector<HTMLElement>('[data-trackwrap]')!;
  const player = section.querySelector<HTMLElement>('[data-player]')!;
  const phone = section.querySelector<HTMLElement>('[data-phone]')!;
  const svg = section.querySelector<SVGSVGElement>('[data-room-skel]')!;
  const beats = [...section.querySelectorAll<HTMLElement>('[data-beat]')];
  const hint = section.querySelector<HTMLElement>('.rr-scrollhint');
  const track = new Track(section.querySelector('canvas')!);
  let p = 0;
  const render = (t: number) => {
    const e = inOut(seg(p, 0.5, 0.74));
    placeDive(world, wrap, e);
    gsap.set(player, { opacity: out(seg(p, 0.18, 0.26)) * (1 - seg(p, 0.54, 0.64)) });
    gsap.set(svg, { opacity: 1 - seg(p, 0.5, 0.58) });
    gsap.set(phone, { opacity: window4(p, 0.2, 0.28, 0.5, 0.56) * (0.75 + 0.25 * Math.sin(t * 4)) });
    const f = standLoop(t); if (f) poseRoomSkeleton(svg, f, seg(p, 0.22, 0.38));
    gsap.set(wrap, { opacity: out(seg(p, 0.42, 0.48)) });
    const w = [window4(p, -1, 0, 0.12, 0.17), window4(p, 0.2, 0.25, 0.36, 0.41), window4(p, 0.44, 0.49, 0.64, 0.69), out(seg(p, 0.76, 0.81))];
    beats.forEach((b, i) => gsap.set(b, { opacity: w[i], visibility: w[i] > 0.01 ? 'visible' : 'hidden', y: (1 - w[i]) * 24 }));
    if (hint) gsap.set(hint, { opacity: 1 - seg(p, 0.02, 0.06) });
    const st = emptyState();
    st.travel = p * 60 + t * 0.6; st.runner = out(seg(p, 0.72, 0.8)); st.lanesGlow = window4(p, 0.78, 0.84, 0.97, 1.2);
    st.runnerX = out(seg(p, 0.86, 0.9)) - out(seg(p, 0.93, 0.97));
    for (let i = 0; i < 7; i++) st.coins.push({ z: 4 + i * 5 - (st.travel % 5), lane: [0, 1, 1, -1, 0, 0, 1][i] });
    if (p > 0.4) track.draw(st);
  };
  const resize = () => track.resize();
  resize(); addEventListener('resize', resize); cleanups.push(() => removeEventListener('resize', resize));
  TRIGGERS.stage = ScrollTrigger.create({ trigger: section, pin, start: 'top top', end: desktop() ? '+=520%' : '+=420%', scrub: 0.5, anticipatePin: 1, onUpdate: (s) => (p = s.progress) });
  buildRoomSkeleton(svg);
  gsap.set(beats[0], { opacity: 1, visibility: 'visible' });
  loopWhileVisible(section, (t) => render(t));
  render(0);
}

/* ---------- scene: finale (10), the dive played backwards ---------- */
function sceneFinale(section: HTMLElement) {
  const pin = section.querySelector<HTMLElement>('[data-pin]')!;
  const world = section.querySelector<HTMLElement>('[data-world]')!;
  const wrap = section.querySelector<HTMLElement>('[data-trackwrap]')!;
  const beat = section.querySelector<HTMLElement>('[data-beat]')!;
  const shade = section.querySelector<HTMLElement>('.rr-stage__shade')!;
  const track = new Track(section.querySelector('canvas')!);
  let p = 0;
  const render = (t: number) => {
    const e = 1 - inOut(seg(p, 0.05, 0.55));
    placeDive(world, wrap, e);
    gsap.set(wrap, { opacity: 1 - seg(p, 0.5, 0.6) });
    const w = out(seg(p, 0.6, 0.72));
    gsap.set(beat, { opacity: w, visibility: w > 0.01 ? 'visible' : 'hidden', y: (1 - w) * 24 });
    gsap.set(shade, { opacity: w });
    const st = emptyState(); st.travel = p * 40 + t * 1.2; st.runner = 1;
    for (let i = 0; i < 7; i++) st.coins.push({ z: 4 + i * 5 - (st.travel % 5), lane: [0, 1, 1, -1, 0, 0, 1][i] });
    if (p < 0.62) track.draw(st);
  };
  const resize = () => track.resize();
  resize(); addEventListener('resize', resize); cleanups.push(() => removeEventListener('resize', resize));
  TRIGGERS.finale = ScrollTrigger.create({ trigger: section, pin, start: 'top top', end: desktop() ? '+=260%' : '+=220%', scrub: 0.5, anticipatePin: 1, onUpdate: (s) => (p = s.progress) });
  loopWhileVisible(section, (t) => render(t));
  render(0);
}

/* ---------- scene: the body is the remote (5) ---------- */
function sceneRemote(section: HTMLElement, pinned: boolean, still: boolean) {
  const canvas = section.querySelector<HTMLCanvasElement>('[data-track="remote"]')!;
  const pip = section.querySelector<HTMLCanvasElement>('[data-pip="remote"]')!;
  const lines = [...section.querySelectorAll<HTMLElement>('[data-line]')];
  const chips = [...section.querySelectorAll<HTMLElement>('[data-move]')];
  const track = new Track(canvas);
  if (pinned && desktop()) track.cx = 0.5 + 0.17 * textDir();
  let p = 0;
  const render = (t: number) => {
    const r = remoteAt(p, t);
    track.draw(r.st); drawPip(pip, r.frame);
    chips.forEach((c, i) => { c.classList.toggle('is-on', r.active === i && !r.done[i]); c.classList.toggle('is-done', r.done[i]); });
    if (pinned) lines.forEach((l, i) => l.classList.toggle('is-on', i === Math.max(0, r.active === -1 ? (p > 0.5 ? 2 : 0) : r.active)));
  };
  const resize = () => { track.resize(); render(performance.now() / 1000); };
  resize(); addEventListener('resize', resize); cleanups.push(() => removeEventListener('resize', resize));
  if (pinned) {
    TRIGGERS.remote = ScrollTrigger.create({ trigger: section, pin: section.querySelector<HTMLElement>('[data-pin]')!, start: 'top top', end: desktop() ? '+=320%' : '+=280%', scrub: 0.5, anticipatePin: 1, onUpdate: (s) => (p = s.progress) });
    loopWhileVisible(section, (t) => render(t));
  } else if (!still) {
    loopWhileVisible(section, (t) => { p = (t / 9) % 1; render(t); });
  } else {
    p = MOVES[0].a + (MOVES[0].b - MOVES[0].a) * 0.58; // the jump, mid-air
    poseReady.then(() => render(0));
  }
}

/* ---------- scene: on the beat (6) ---------- */
const BPM = 140; // the first song's tempo (room-rush decisions.md, P-37)
let audio: HTMLAudioElement | null = null;
function sceneBeat(section: HTMLElement, pinned: boolean, still: boolean) {
  const canvas = section.querySelector<HTMLCanvasElement>('[data-track="beat"]')!;
  const track = new Track(canvas);
  const btn = section.querySelector<HTMLButtonElement>('[data-sound]')!;
  const label = section.querySelector<HTMLElement>('[data-sound-label]')!;
  btn.hidden = false;
  let p = 0; let beatClock = 0; let lastBeat = -1; let pulse = 0;
  const types: Ob['type'][] = ['low', 'beam', 'tower', 'low', 'tower', 'beam'];
  const lanes = [0, -1, 1, 1, 0, -1];
  const render = (_t: number, dt: number) => {
    if (audio && !audio.paused) beatClock = audio.currentTime * (BPM / 60);
    else if (!pinned && !still) beatClock += dt * (BPM / 60) * 0.5;
    const travel = (pinned ? p * 30 : 0) + beatClock * 3; // 3 track units per beat: one tick each
    const beatIdx = Math.floor(travel / 3);
    if (beatIdx !== lastBeat) { lastBeat = beatIdx; pulse = 1; }
    pulse = Math.max(0, pulse - dt * 4);
    const st = emptyState(); st.travel = travel; st.ticks = true; st.hitPulse = pulse; st.runner = 1;
    const phase = travel % 3;
    for (let i = 0; i < 8; i++) {
      const n = beatIdx + i + 2; if (n % 2) continue; // an obstacle on every other beat
      st.obstacles.push({ z: (i + 2) * 3 - phase + RUNNER_Z, lane: lanes[n % 6], type: types[n % 6] });
    }
    const near = st.obstacles.filter((o) => Math.abs(o.z - RUNNER_Z) < 1.6)[0];
    if (near) {
      const k = 1 - Math.abs(near.z - RUNNER_Z) / 1.6;
      if (near.type === 'low') { st.lift = clamp(k) * 0.9; st.jumpT = clamp((RUNNER_Z + 1.6 - near.z) / 3.2); }
      if (near.type === 'beam') st.crouch = clamp(k * 1.4);
      if (near.type === 'tower') st.runnerX = near.lane === 0 ? clamp(k * 2) : 0;
    }
    track.draw(st);
  };
  const resize = () => { track.resize(); render(0, 0); };
  resize(); addEventListener('resize', resize); cleanups.push(() => removeEventListener('resize', resize));
  const setBtn = () => { const on = !!audio && !audio.paused; btn.setAttribute('aria-pressed', String(on)); label.textContent = on ? CONFIG.soundStop : CONFIG.sound; };
  const onClick = () => {
    if (!audio) { audio = new Audio('/room-rush/music-city.m4a'); audio.loop = true; audio.addEventListener('pause', setBtn); audio.addEventListener('play', setBtn); }
    audio.paused ? audio.play().catch(() => {}) : audio.pause();
    if (still) loops.add(render);
  };
  btn.addEventListener('click', onClick); cleanups.push(() => btn.removeEventListener('click', onClick));
  setBtn();
  if (pinned) {
    TRIGGERS.beat = ScrollTrigger.create({ trigger: section, pin: section.querySelector<HTMLElement>('[data-pin]')!, start: 'top top', end: desktop() ? '+=150%' : '+=130%', scrub: 0.5, anticipatePin: 1, onUpdate: (s) => (p = s.progress) });
    loopWhileVisible(section, render);
  } else if (!still) loopWhileVisible(section, render);
  else render(0, 0);
}

/* ---------- scene: workout (7), a sideways row ---------- */
function sceneWorkout(section: HTMLElement) {
  const row = section.querySelector<HTMLElement>('[data-hrow]')!;
  const pin = section.querySelector<HTMLElement>('[data-pin]')!;
  const dist = () => Math.max(0, row.scrollWidth - (pin.clientWidth - 2 * parseFloat(getComputedStyle(pin).paddingInlineStart)));
  const tw = gsap.fromTo(row, { x: 0 }, {
    x: () => -textDir() * dist(), ease: 'none',
    scrollTrigger: { trigger: section, pin, start: 'top top', end: () => `+=${Math.max(innerHeight * 1.2, dist() * 1.2)}`, scrub: 0.5, anticipatePin: 1, invalidateOnRefresh: true },
  });
  TRIGGERS.workout = tw.scrollTrigger!;
}

/* ---------- scene: worlds (8) ---------- */
function sceneWorlds(section: HTMLElement) {
  const pin = section.querySelector<HTMLElement>('[data-pin]')!;
  const desert = section.querySelector<HTMLElement>('[data-world-shot="desert"]')!;
  const cards = section.querySelectorAll<HTMLElement>('.rr-runners li');
  const tl = gsap.timeline({ scrollTrigger: { trigger: section, pin, start: 'top top', end: '+=150%', scrub: 0.5, anticipatePin: 1 } });
  TRIGGERS.worlds = tl.scrollTrigger!;
  tl.fromTo(desert, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.inOut' }, 0.3)
    .fromTo(cards, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.12, ease: 'power3.out' }, 0.05)
    .to({}, { duration: 0.3 });
}

/* ---------- scene: privacy (9), the skeleton inside the phone ---------- */
function scenePrivacy(section: HTMLElement, still: boolean) {
  const c = section.querySelector<HTMLCanvasElement>('[data-pip="privacy"]')!;
  const seqs: (keyof Pose['seq'])[] = ['stand', 'jump', 'stand', 'squat', 'stand', 'step'];
  const render = (t: number) => {
    if (!POSE) return;
    if (still) return drawPip(c, POSE.seq.stand[0]);
    let k = (t * POSE.fps) % seqs.reduce((n, s) => n + POSE!.seq[s].length, 0);
    for (const s of seqs) { const n = POSE.seq[s].length; if (k < n) return drawPip(c, POSE.seq[s][Math.floor(k)]); k -= n; }
  };
  if (still) poseReady.then(() => render(0)); else loopWhileVisible(section, render);
}

/* ---------- reveals in the stacked page ---------- */
function reveals(story: boolean) {
  const els = document.querySelectorAll(story ? '.reveal, .rr-panel, .rr-worlds__shots figure, .rr-runners li' : '.reveal, .rr-beat, .rr-panel, .rr-worlds__shots figure, .rr-runners li');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  els.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
}

/* ---------- build / rebuild ---------- */
function build() {
  const still = reducedMotion();
  const story = !still;
  const pinned = desktop() && story;
  root.classList.toggle('rr-story', story);
  root.classList.toggle('rr-pinned', pinned);
  if (pinned && !lenis) {
    lenis = new Lenis({ smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(lenisRaf); gsap.ticker.lagSmoothing(0);
  }
  ctx = gsap.context(() => {
    const q = (s: string) => document.querySelector<HTMLElement>(s)!;
    if (story) sceneStage(q('[data-scene="stage"]'));
    sceneRemote(q('[data-scene="remote"]'), story, still);
    sceneBeat(q('[data-scene="beat"]'), story, still);
    if (pinned) { sceneWorkout(q('[data-scene="workout"]')); sceneWorlds(q('[data-scene="worlds"]')); }
    scenePrivacy(q('[data-scene="privacy"]'), still);
    if (story) sceneFinale(q('[data-scene="finale"]'));
  });
  if (!pinned && !still) reveals(story);
  ScrollTrigger.refresh();
}
const lenisRaf = (t: number) => lenis?.raf(t * 1000);
function teardown() {
  ctx?.revert(); ctx = null;
  cleanups.splice(0).forEach((f) => f());
  loops.clear();
  if (lenis) { gsap.ticker.remove(lenisRaf); lenis.destroy(); lenis = null; }
  document.querySelectorAll('.is-in').forEach((el) => el.classList.remove('is-in'));
  document.querySelectorAll<HTMLElement>('[data-world], [data-trackwrap], [data-beat], [data-player], [data-phone], [data-room-skel], .rr-stage__shade, .rr-scrollhint').forEach((el) => el.removeAttribute('style'));
}
function rebuild() { const y = scrollY; teardown(); build(); scrollTo(0, Math.min(y, document.body.scrollHeight)); }

/* motion toggle: the same key as the rest of the iDone site */
const motionBtn = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
const setMotionLabel = () => {
  if (!motionBtn) return;
  const red = reducedMotion();
  motionBtn.textContent = red ? CONFIG.motionOn : CONFIG.motionOff;
  motionBtn.setAttribute('aria-pressed', String(red));
};
motionBtn?.addEventListener('click', () => {
  const next = reducedMotion() ? 'full' : 'reduced';
  root.dataset.motion = next;
  try { localStorage.setItem('idone-motion', next); } catch { /* storage may be blocked */ }
  setMotionLabel(); rebuild();
});
setMotionLabel();

let wasDesktop = desktop();
let resizeTimer = 0;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => { if (desktop() !== wasDesktop) { wasDesktop = desktop(); rebuild(); } }, 200);
});

requestAnimationFrame(tick);
Promise.all([document.fonts.ready, poseReady]).then(build);
