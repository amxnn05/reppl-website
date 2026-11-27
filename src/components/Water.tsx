"use client";

import { useEffect, useRef } from "react";

/*
 * The hero's water: one shader, no picture. A still surface with a slow
 * swell, lit from the upper left, so its slopes read as fine light and dark
 * lines in the page's own colours (the canvas is transparent; the page
 * shows through). Drops spread as rings and settle: a few fall by
 * themselves, the pointer leaves soft ones along its path, a click drops a
 * stone. Nothing is drawn while the hero is out of sight; while only the
 * swell moves, every other frame is enough. Without WebGL, or with reduced
 * motion, the CSS rings stay (Ripple.tsx).
 */

/** Drops the shader remembers. */
const DROPS = 20;
/** Seconds a drop lives. */
const LIFE = 7;

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 u_res;      // canvas pixels
uniform float u_ratio;   // canvas pixels per CSS pixel
uniform float u_time;
uniform vec4 u_drops[${DROPS}]; // x, y (CSS px), age (s), strength
uniform vec3 u_ink;
uniform vec3 u_light;
uniform vec2 u_amount;   // how strong the lit and the shaded slopes are
uniform vec2 u_centre;   // the ripple's home, CSS px

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.31, 289.17))) * 26737.367); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// The surface's slope at p (CSS px), worked out directly rather than from
// three heights: one pass over the drops per pixel.
vec2 slope(vec2 p) {
  float t = u_time;
  // The swell: long, slow, low; its slope from two noise lookups each way.
  vec2 s1 = p / 240.0 + vec2(t * 0.035, t * 0.02);
  float n0 = noise(s1);
  vec2 g = vec2(noise(s1 + vec2(0.02, 0.0)) - n0, noise(s1 + vec2(0.0, 0.02)) - n0) * (1.1 / (0.02 * 240.0));
  // Each drop: a ring that travels out behind its front and fades.
  for (int i = 0; i < ${DROPS}; i++) {
    vec4 d = u_drops[i];
    if (d.w <= 0.0) continue;
    vec2 v = p - d.xy;
    float r = length(v) + 0.001;
    float front = d.z * 80.0;
    float inside = smoothstep(front + 20.0, front - 30.0, r) * smoothstep(front - 380.0, front - 90.0, r);
    if (inside <= 0.0) continue;
    float fade = exp(-d.z * 0.38) / (1.0 + r / 260.0);
    g += (v / r) * d.w * inside * fade * 0.17 * cos(r * 0.17 - d.z * 8.0);
  }
  return g;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_ratio;
  vec2 g = slope(p);
  // Light from the upper left: slopes facing it are lighter, the others ink.
  float lit = dot(g, normalize(vec2(-0.6, -0.8)));
  float a = clamp(abs(lit) * 7.0, 0.0, 1.0);
  vec3 col = lit > 0.0 ? u_light : u_ink;
  // Strongest around the ripple's home, gone at the edges and the bottom.
  vec2 q = (p - u_centre) / vec2(u_res.x / u_ratio * 0.62, u_res.y / u_ratio * 0.62);
  float mask = (1.0 - smoothstep(0.35, 1.0, length(q))) * (1.0 - smoothstep(0.7, 1.0, p.y / (u_res.y / u_ratio)));
  a *= mask * (lit > 0.0 ? u_amount.x : u_amount.y);
  gl_FragColor = vec4(col * a, a);
}
`;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/** A CSS colour (any form the browser knows) as 0..1 RGB. */
function rgb(css: string, probe: HTMLElement): [number, number, number] {
  probe.style.color = css;
  const m = getComputedStyle(probe).color.match(/[\d.]+/g) ?? ["0", "0", "0"];
  return [Number(m[0]) / 255, Number(m[1]) / 255, Number(m[2]) / 255];
}

export function Water() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement; // .hero-bg
    const hero = box?.parentElement; // the hero section
    if (!canvas || !box || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // No water where WebGL would run on the CPU (no GPU, or a blocklisted
    // one): the CSS rings stay, which cost nothing.
    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      powerPreference: "low-power",
      failIfMajorPerformanceCaveat: true,
    });
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const renderer = info && gl ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    if (/swiftshader|llvmpipe|software|softpipe/i.test(renderer)) return;
    const vs = gl && compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = gl && compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const program = gl?.createProgram();
    if (!gl || !vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.bindAttribLocation(program, 0, "a_pos");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.clearColor(0, 0, 0, 0);

    const at = (n: string) => gl.getUniformLocation(program, n);
    const u = {
      res: at("u_res"),
      ratio: at("u_ratio"),
      time: at("u_time"),
      drops: at("u_drops"),
      ink: at("u_ink"),
      light: at("u_light"),
      amount: at("u_amount"),
      centre: at("u_centre"),
    };

    const narrow = window.innerWidth < 720;
    let ratio = Math.min(window.devicePixelRatio || 1, 1.25) * (narrow ? 0.75 : 1);
    let cssW = 1;
    let cssH = 1;
    let homeX = 0.5;
    let homeY = 0.58;
    const size = () => {
      const r = canvas.getBoundingClientRect();
      cssW = Math.max(1, r.width);
      cssH = Math.max(1, r.height);
      // The ripple's home: where the CSS rings centre, inside the canvas.
      const ring = box.querySelector(".ripple")?.getBoundingClientRect();
      if (ring) {
        homeX = Math.min(0.9, Math.max(0.1, (ring.left + ring.width / 2 - r.left) / cssW));
        homeY = Math.min(0.85, Math.max(0.15, (ring.top + ring.height / 2 - r.top) / cssH));
      }
      const w = Math.round(cssW * ratio);
      const h = Math.round(cssH * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.res, w, h);
      gl.uniform1f(u.ratio, ratio);
      gl.uniform2f(u.centre, cssW * homeX, cssH * homeY);
    };

    const drops = new Float32Array(DROPS * 4);
    const born = new Float64Array(DROPS).fill(-1e9);
    let slot = 0;
    const drop = (x: number, y: number, strength: number) => {
      drops[slot * 4] = x;
      drops[slot * 4 + 1] = y;
      drops[slot * 4 + 3] = strength;
      born[slot] = performance.now();
      slot = (slot + 1) % DROPS;
      wake();
    };

    let alive = true;
    let visible = true;
    let frame = 0;
    let tick = 0;
    let last = 0;
    // The guard: the time between frames, averaged over a second or so.
    // Slow (under ~35 fps): fewer pixels; still slow at the fewest: the
    // water bows out and the CSS rings come back.
    let frames = 0;
    let spent = 0;
    const start = performance.now();

    const draw = (now: number, force = false) => {
      frame = 0;
      if (!alive) return;
      let busy = false;
      for (let i = 0; i < DROPS; i++) {
        const age = (now - born[i]) / 1000;
        drops[i * 4 + 2] = age;
        if (age > LIFE) drops[i * 4 + 3] = 0;
        else if (drops[i * 4 + 3] > 0) busy = true;
      }
      tick += 1;
      // Only the swell moving: every other frame is enough.
      if (force || busy || tick % 2 === 0) {
        gl.uniform1f(u.time, (now - start) / 1000);
        gl.uniform4fv(u.drops, drops);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      const dt = last ? now - last : 16;
      last = now;
      // Ignore a frame after a pause (a hidden tab, a long scroll away).
      if (!force && dt < 250) {
        frames += 1;
        spent += dt;
      }
      if (frames === 60) {
        const average = spent / frames;
        frames = 0;
        spent = 0;
        if (average > 28) {
          if (ratio > 0.55) {
            ratio = Math.max(0.5, ratio * 0.7);
            size();
          } else {
            stop();
            return;
          }
        }
      }
      if (visible && !force) frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      alive = false;
      cancelAnimationFrame(frame);
      frame = 0;
      delete box.dataset.water;
      canvas.style.display = "none";
    };
    const wake = () => {
      if (!frame && visible && alive) frame = requestAnimationFrame(draw);
    };
    // The page's colours, again whenever the theme changes.
    const probe = document.createElement("span");
    probe.style.display = "none";
    document.body.appendChild(probe);
    const colours = () => {
      const css = getComputedStyle(document.documentElement);
      const ink = rgb(css.getPropertyValue("--ink").trim() || "#1c1b18", probe);
      // Dark page (light ink): a soft light sheen, stronger on the lit side.
      // Light page: white light, ink shade.
      const dark = ink[0] * 0.3 + ink[1] * 0.59 + ink[2] * 0.11 > 0.5;
      // (Black can't show on a near-black page: there both sides are light.)
      gl.uniform3fv(u.light, dark ? ink : [1, 1, 1]);
      gl.uniform3fv(u.ink, ink);
      gl.uniform2f(u.amount, dark ? 0.42 : 0.75, dark ? 0.1 : 0.32);
      draw(performance.now(), true);
    };



    // Drops by themselves: one at the ripple's home now and then, others nearby.
    const rain = window.setInterval(() => {
      if (!visible || document.hidden) return;
      const home = Math.random() < 0.4;
      const x = cssW * (home ? homeX : 0.2 + Math.random() * 0.6);
      const y = cssH * (home ? homeY : 0.3 + Math.random() * 0.45);
      drop(x, y, home ? 1.0 : 0.55);
    }, 2600);

    // The pointer leaves soft drops along its path; a click, a stone.
    let lastDrop: { x: number; y: number } | null = null;
    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top, inside: e.clientY >= r.top && e.clientY <= r.bottom };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const p = local(e);
      if (!p.inside) return;
      if (!lastDrop || Math.hypot(p.x - lastDrop.x, p.y - lastDrop.y) > 70) {
        drop(p.x, p.y, 0.32);
        lastDrop = p;
      }
    };
    const press = (e: PointerEvent) => {
      const p = local(e);
      if (p.inside) drop(p.x, p.y, 1.4);
    };

    const resize = new ResizeObserver(() => {
      size();
      draw(performance.now(), true);
    });
    const sight = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting) && !document.hidden;
      if (visible) wake();
    });
    const onVisibility = () => {
      visible = !document.hidden && box.getBoundingClientRect().bottom > 0;
      if (visible) wake();
    };
    const theme = new MutationObserver(colours);

    size();
    colours();
    box.dataset.water = "live";
    drop(cssW * homeX, cssH * homeY, 1.0);
    resize.observe(box);
    sight.observe(box);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerdown", press, { passive: true });

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.clearInterval(rain);
      resize.disconnect();
      sight.disconnect();
      theme.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", press);
      probe.remove();
      delete box.dataset.water;
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return <canvas ref={canvasRef} className="water" aria-hidden="true" />;
}
