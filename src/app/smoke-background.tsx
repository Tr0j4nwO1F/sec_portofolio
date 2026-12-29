"use client";

import { useEffect, useRef } from "react";

const VERT = `
attribute vec2 p;
varying vec2 vUv;
void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }
`;

// Domain-warped fbm "smoke" that drags the background image around and
// recolours it with the logo palette (navy -> cyan -> blue -> violet -> pink).
const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform float uTime;
uniform vec2 uRes;
uniform float uImgAspect;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.02 + 7.3; a *= 0.5; }
  return v;
}

vec3 palette(float x) {
  vec3 navy = vec3(0.027, 0.063, 0.102);
  vec3 cyan = vec3(0.18, 0.77, 0.79);
  vec3 blue = vec3(0.29, 0.56, 0.88);
  vec3 violet = vec3(0.48, 0.50, 0.91);
  vec3 pink = vec3(0.89, 0.49, 0.94);
  x = clamp(x, 0.0, 1.0);
  vec3 c = mix(navy, cyan, smoothstep(0.0, 0.3, x));
  c = mix(c, blue, smoothstep(0.25, 0.55, x));
  c = mix(c, violet, smoothstep(0.5, 0.78, x));
  c = mix(c, pink, smoothstep(0.75, 1.0, x));
  return c;
}

void main() {
  float t = uTime;
  vec2 uv = vUv;
  uv.y = 1.0 - uv.y;

  // "cover" the viewport with the image, anchored to the top
  float screenAspect = uRes.x / uRes.y;
  vec2 iuv = uv;
  if (screenAspect > uImgAspect) {
    iuv.y = uv.y * (uImgAspect / screenAspect);
  } else {
    iuv.x = (uv.x - 0.5) * (screenAspect / uImgAspect) + 0.5;
  }

  // smoke flow field
  vec2 p = vec2(uv.x * screenAspect, uv.y) * 1.6;
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.05)), fbm(p + vec2(5.2, 1.3) - t * 0.04));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + t * 0.06),
                fbm(p + 3.0 * q + vec2(8.3, 2.8) - t * 0.05));

  vec2 warped = iuv + (r - 0.5) * 0.22 + (q - 0.5) * 0.08;
  warped.y += sin(t * 0.15 + uv.x * 3.0) * 0.015;
  vec3 tex = texture2D(uTex, clamp(warped, 0.0, 1.0)).rgb;
  float img = max(tex.b, max(tex.r, tex.g));

  float smoke = fbm(p * 1.4 + 2.5 * r + t * 0.03);
  float fall = 1.0 - smoothstep(0.0, 1.1, uv.y);          // stronger toward the top
  float amt = img * 1.15 + pow(smoke, 2.4) * 0.55 * fall;

  float tone = clamp(amt * 0.72 + (r.x - 0.5) * 0.3 + uv.x * 0.08, 0.0, 1.0);
  vec3 col = palette(tone);
  col = mix(vec3(0.027, 0.063, 0.102), col, clamp(amt * 1.0, 0.0, 0.7));

  // vignette keeps text readable
  col *= 0.95 - 0.35 * distance(uv, vec2(0.5, 0.35));
  gl_FragColor = vec4(col, 1.0);
}
`;

export default function SmokeBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn("Smoke background shader:", gl.getShaderInfoLog(s));
      }
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("Smoke background shader failed:", gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "uTime");
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uAspect = gl.getUniformLocation(prog, "uImgAspect");
    gl.uniform1i(gl.getUniformLocation(prog, "uTex"), 0);
    gl.uniform1f(uAspect, 1182 / 598);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 255]),
    );
    for (const [k, v] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ] as const) {
      gl.texParameteri(gl.TEXTURE_2D, k, v);
    }

    let disposed = false;
    const img = new Image();
    img.onload = () => {
      if (disposed) return;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.uniform1f(uAspect, img.naturalWidth / img.naturalHeight);
    };
    img.src = "/home_background.png";

    // Render at reduced resolution: smoke is soft, and it keeps the GPU cool.
    const resize = () => {
      // fewer pixels to shade on phones
      const SCALE = window.innerWidth < 700 ? 0.35 : 0.5;
      canvas.width = Math.max(1, Math.floor(window.innerWidth * SCALE));
      canvas.height = Math.max(1, Math.floor(window.innerHeight * SCALE));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const draw = (now: number) => {
      if (disposed) return;
      gl.uniform1f(uTime, reduced ? 12 : (now - start) / 1000 + 12);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    if (reduced) img.addEventListener("load", () => requestAnimationFrame(draw));

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      // Don't lose the context here: React StrictMode re-runs this effect on
      // the same canvas, and a lost context can't be reused.
      gl.deleteProgram(prog);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
    };
  }, []);

  return (
    <div className="site-bg" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
