// @ts-nocheck
(() => {
  "use strict";

  const ASSET_URLS = {
    rose: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_421649b1-a9ad-4cfa-a2c7-94474fb7b47e.png&w=1100&q=85",
    tulip: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_c542117f-f914-430e-9d66-11600656d5b5.png&w=1100&q=85",
    daisy: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064049_1c513949-f2c8-4fa0-9a41-434263dfff57.png&w=1100&q=85",
    lavender: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064050_33fee120-0ace-4779-87b0-54b09fe7222e.png&w=1100&q=85",
    sunflower: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064053_f629d2e0-9eb5-4076-8485-8118281f1414.png&w=1100&q=85",
    bluebell: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064052_72fc4098-edd5-480d-a1ca-a060ea8e29c0.png&w=1100&q=85",
    petals: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_54b177d1-366b-41a8-ba7b-2d6ddfffe44f.png&w=1600&q=85",
    big: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_f03bcdcf-77ec-44fe-b959-6f65a074b8d6.png&w=1600&q=85",
    knit: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261223_064051_59d0524d-6ae6-4775-b419-e06b74199218.png&w=512&q=85",
  };

  const hexToRgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };

  const LIGHT_RGB = hexToRgb("#fff3e6");
  const DARK_RGB = hexToRgb("#4a2f3a");
  const CREAM_RGB = hexToRgb("#f3e6cf");
  const CREAM_HEX = "#f3e6cf";

  const SLIDES = [
    {
      key: "rose", num: "01", word: "Roses", label: "CROCHET ROSES",
      lines: ["MADE", "TO BE", "kept."], copy: "A bouquet that never needs water.",
      composition: "Nine roses in cotton yarn", bgHex: "#a63c51", dark: true,
      ribbonHex: "#c02a4e", cells: [0, 1, 2, 3], bow: [0.492, 0.69],
    },
    {
      key: "tulip", num: "02", word: "Tulips", label: "CROCHET TULIPS",
      lines: ["SPRING", "ALL", "year."], copy: "Soft stems that open every day.",
      composition: "Five tulips in cotton yarn", bgHex: "#f7d3d2", dark: false,
      ribbonHex: "#ec8fa4", cells: [4, 5, 4, 2], bow: [0.508, 0.685],
    },
    {
      key: "daisy", num: "03", word: "Daisies", label: "CROCHET DAISIES",
      lines: ["SUNDAY", "IN A", "stitch."], copy: "Five daisies for slow mornings.",
      composition: "Five daisies in cotton yarn", bgHex: "#f3e6cf", dark: false,
      ribbonHex: "#aebb90", cells: [6, 7, 6, 7], bow: [0.484, 0.69],
    },
    {
      key: "lavender", num: "04", word: "Lavender", label: "CROCHET LAVENDER",
      lines: ["A CALM", "TO", "hold."], copy: "A quiet violet, worked by hand.",
      composition: "Tall stems in cotton yarn", bgHex: "#7568a2", dark: true,
      ribbonHex: "#c4aef0", cells: [8, 9, 8, 9], bow: [0.497, 0.705],
    },
    {
      key: "sunflower", num: "05", word: "Sunny", label: "CROCHET SUNFLOWERS",
      lines: ["LIGHT", "ALL", "winter."], copy: "Three suns for a north window.",
      composition: "Three blooms in cotton yarn", bgHex: "#f0d9a0", dark: false,
      ribbonHex: "#e3a433", cells: [10, 10, 10, 10], bow: [0.507, 0.695],
    },
    {
      key: "bluebell", num: "06", word: "Bluebells", label: "CROCHET BLUEBELLS",
      lines: ["A WOOD", "IN", "blue."], copy: "Small bells from a shaded path.",
      composition: "Eight bells in cotton yarn", bgHex: "#c5cfea", dark: false,
      ribbonHex: "#6a92e0", cells: [11, 11, 11, 11], bow: [0.43, 0.69],
    },
  ].map((s) => {
    const bg = hexToRgb(s.bgHex);
    const ribbon = hexToRgb(s.ribbonHex);
    const text = s.dark ? LIGHT_RGB : DARK_RGB;
    const coolTarget = s.dark ? [0.2, 0.16, 0.42] : [0.7, 0.77, 0.96];
    const coolAmt = s.dark ? 0.22 : 0.42;
    const cool = [
      bg[0] + (coolTarget[0] - bg[0]) * coolAmt,
      bg[1] + (coolTarget[1] - bg[1]) * coolAmt,
      bg[2] + (coolTarget[2] - bg[2]) * coolAmt,
    ];
    return { ...s, bg, cool, ribbon, text };
  });

  const mulberry32 = (seed) => {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
  const smooth = (t) => t * t * (3 - 2 * t);
  const out3 = (t) => 1 - Math.pow(1 - t, 3);
  const out5 = (t) => 1 - Math.pow(1 - t, 5);
  const in2 = (t) => t * t;
  const glide = (t) => 1 - Math.pow(1 - Math.pow(clamp(t), 1.6), 3);
  const mixRgb = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  const rgbCss = (rgb) => `rgb(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)})`;

  // Small inset prevents bilinear/mipmap bleed across sprite-sheet cell borders
  const UV_PAD = 0.003;
  const petalUV = (cell) => {
    const col = cell % 4;
    const row = Math.floor(cell / 4);
    return [col / 4 + UV_PAD, row / 3 + UV_PAD, (col + 1) / 4 - UV_PAD, (row + 1) / 3 - UV_PAD];
  };
  const bigUV = (cell) => {
    const col = cell % 2;
    const row = Math.floor(cell / 2);
    return [col / 2 + UV_PAD, row / 2 + UV_PAD, (col + 1) / 2 - UV_PAD, (row + 1) / 2 - UV_PAD];
  };

  const BASE_RESTING = [
    { x: 0.111, y: 0.222, size: 58 * 1.32 },
    { x: 0.247, y: 0.548, size: 62 * 1.32 },
    { x: 0.826, y: 0.522, size: 64 * 1.32 },
    { x: 0.702, y: 0.845, size: 60 * 1.32 },
    { x: 0.915, y: 0.735, size: 44 * 1.32 },
  ];

  const SLIDE_RESTING = SLIDES.map((s, si) => {
    const rng = mulberry32(101 + si * 73);
    return BASE_RESTING.map((bp, pi) => {
      let x = bp.x;
      let y = bp.y;
      if (si > 0 && pi === 1) { x = 0.262; y = 0.375; }
      if ((si === 1 || si === 3 || si === 5) && (pi === 0 || pi === 2 || pi === 3)) {
        y = lerp(y, 1 - y, 0.35);
      }
      x += (rng() * 2 - 1) * 0.015;
      y += (rng() * 2 - 1) * 0.025;
      const cell = pi < 4 ? s.cells[pi] : s.cells[si % 4];
      return {
        x, y, size: bp.size, cell,
        phaseX: rng() * Math.PI * 2, phaseY: rng() * Math.PI * 2, phaseR: rng() * Math.PI * 2,
        speed: 0.29 + rng() * 0.06,
        rxBase: (rng() * 2 - 1) * 0.32, ryBase: (rng() * 2 - 1) * 0.35, rzBase: rng() * Math.PI * 2,
        bendX: 0.14 + rng() * 0.14, bendY: (rng() * 2 - 1) * 0.12,
        front: pi === 4, blur: pi === 4 ? 1.15 : 0.0,
      };
    });
  });

  const INTRO_SPIRAL = (() => {
    const rng = mulberry32(777);
    const list = [];
    const count = 46;
    for (let i = 0; i < count; i++) {
      const f = i / (count - 1);
      list.push({
        f,
        angle: i * 2.4 + (rng() - 0.5) * 0.08,
        lengthFrac: lerp(0.36, 1.18, Math.pow(f, 0.85)),
        widthFrac: lerp(0.76, 0.96, f),
        cell: f < 0.22 ? 0 : f < 0.48 ? 1 : f < 0.78 ? 2 : 3,
        openDelay: lerp(0, 0.48, f),
        tiltClosed: lerp(1.08, 0.68, f),
        tiltOpen: lerp(0.78, 0.06, f),
        bendX: lerp(0.28, 0.14, f) + (rng() - 0.5) * 0.06,
        bendY: lerp(0.22, -0.06, f) + (rng() - 0.5) * 0.06,
        baseDark: lerp(0.62, 0.76, f),
      });
    }
    return list.reverse();
  })();

  const INTRO_HEART = (() => {
    const rng = mulberry32(991);
    const list = [];
    for (let i = 0; i < 7; i++) {
      const f = i / 6;
      list.push({
        angle: i * 2.39996 + 0.5,
        lengthFrac: lerp(0.2, 0.34, f),
        widthFrac: lerp(0.68, 0.84, f),
        cell: i < 4 ? 0 : 1,
        tiltClosed: lerp(1.16, 1.0, f),
        tiltOpen: lerp(0.95, 0.72, f),
        bendX: 0.36 + (rng() - 0.5) * 0.06,
        bendY: 0.26 + (rng() - 0.5) * 0.05,
        baseDark: 0.58,
      });
    }
    return list.reverse();
  })();

  const INTRO_LOOSE = (() => {
    const rng = mulberry32(512);
    return Array.from({ length: 17 }, (_, i) => {
      const ang = (i / 17) * Math.PI * 2 + (rng() - 0.5) * 0.24;
      return {
        angle: ang, cell: i % 4, size: 0.12 + rng() * 0.075,
        speedMul: 0.88 + rng() * 0.52,
        tumbleX: (rng() * 2 - 1) * 4.2, tumbleY: (rng() * 2 - 1) * 4.2, tumbleZ: (rng() * 2 - 1) * 3.6,
        rx0: rng() * Math.PI, ry0: rng() * Math.PI, rz0: ang + rng() * 0.8,
        bendX: 0.18 + rng() * 0.15, bendY: (rng() - 0.5) * 0.15,
        delay: rng() * 0.08,
      };
    });
  })();

  const makeBreezeList = (seed, oldCells, newCells) => {
    const rng = mulberry32(seed);
    const list = [];
    for (let i = 0; i < 5; i++) {
      list.push({
        cell: oldCells[i % oldCells.length], start: i * 0.04, dur: 0.75 + rng() * 0.3,
        yBase: 0.16 + rng() * 0.68, waveAmp: (0.025 + rng() * 0.035) * (rng() < 0.5 ? 1 : -1),
        waveFreq: 1.4 + rng() * 1.1, size: 46 + rng() * 40, front: i % 2 === 0,
        rx0: rng() * 6, ry0: rng() * 6, rz0: rng() * 6,
        wx: (rng() * 2 - 1) * 2.8, wy: (rng() * 2 - 1) * 3.1, wz: (rng() * 2 - 1) * 2.4,
        bendX: 0.18 + rng() * 0.12, bendY: (rng() - 0.5) * 0.16,
      });
    }
    for (let i = 0; i < 4; i++) {
      list.push({
        cell: newCells[i % newCells.length], start: 0.16 + i * 0.07, dur: 0.75 + rng() * 0.3,
        yBase: 0.18 + rng() * 0.64, waveAmp: (0.025 + rng() * 0.035) * (rng() < 0.5 ? 1 : -1),
        waveFreq: 1.4 + rng() * 1.1, size: 46 + rng() * 40, front: i % 2 === 1,
        rx0: rng() * 6, ry0: rng() * 6, rz0: rng() * 6,
        wx: (rng() * 2 - 1) * 2.8, wy: (rng() * 2 - 1) * 3.1, wz: (rng() * 2 - 1) * 2.4,
        bendX: 0.18 + rng() * 0.12, bendY: (rng() - 0.5) * 0.16,
      });
    }
    return list;
  };

  const FINALE_ITEMS = [
    { idx: 0, key: "rose", x: 792, bottom: 812, h: 541, from: "below", q0: -0.03, q1: 0.24, port: { x: 0.5, bottom: 0.91, h: 330 } },
    { idx: 1, key: "tulip", x: 357, bottom: 793, h: 392, from: "left", q0: 0.13, q1: 0.38, port: { x: 0.2, bottom: 0.89, h: 250 } },
    { idx: 4, key: "sunflower", x: 152, bottom: 793, h: 408, from: "left", q0: 0.25, q1: 0.5, port: { x: 0.17, bottom: 0.655, h: 250 } },
    { idx: 3, key: "lavender", x: 553, bottom: 793, h: 466, from: "above", q0: 0.37, q1: 0.62, port: { x: 0.5, bottom: 0.62, h: 270 } },
    { idx: 2, key: "daisy", x: 1040, bottom: 795, h: 404, from: "right", q0: 0.49, q1: 0.74, port: { x: 0.81, bottom: 0.89, h: 250 } },
    { idx: 5, key: "bluebell", x: 1262, bottom: 795, h: 404, from: "right", q0: 0.61, q1: 0.86, port: { x: 0.82, bottom: 0.655, h: 250 } },
  ];

  const FINALE_DRAW_ORDER = [4, 5, 3, 1, 2, 0].map((idx) => FINALE_ITEMS.find((item) => item.idx === idx));

  const FINALE_GATHER_PETALS = (() => {
    const rng = mulberry32(314);
    return Array.from({ length: 8 }, (_, i) => {
      const ang = (i / 8) * Math.PI * 2 + (rng() - 0.5) * 0.45;
      return {
        cell: i % 4, ang, dist: 240 + rng() * 190, yBias: (rng() - 0.5) * 140,
        size: 46 + rng() * 34, rx: rng() * 6, ry: rng() * 6, rz: rng() * 6,
        bendX: 0.16 + rng() * 0.12, bendY: (rng() - 0.5) * 0.14,
      };
    });
  })();

  const FINALE_PUFFS = FINALE_ITEMS.map((item, ii) => {
    const rng = mulberry32(600 + ii * 41);
    const cells = SLIDES[item.idx].cells;
    return Array.from({ length: 6 }, (_, pi) => {
      const ang = (pi / 6) * Math.PI * 2 + (rng() - 0.5) * 0.5;
      return {
        cell: cells[pi % cells.length], ang, dist: 110 + rng() * 125, sink: 32 + rng() * 44,
        size: 30 + rng() * 26, rx: rng() * 6, ry: rng() * 6, rz: rng() * 6,
        bendX: 0.16 + rng() * 0.14, bendY: (rng() - 0.5) * 0.12,
      };
    });
  });

  const FINALE_RESTING_PETALS = [
    { x: 0.6, y: 0.055, idx: 0, size: 52 },
    { x: 0.683, y: 0.19, idx: 3, size: 48 },
    { x: 0.925, y: 0.325, idx: 5, size: 54 },
    { x: 0.04, y: 0.395, idx: 4, size: 52 },
    { x: 0.322, y: 0.925, idx: 1, size: 50 },
    { x: 0.487, y: 0.275, idx: 2, size: 48 },
    { x: 0.83, y: 0.12, idx: 0, size: 44 },
  ].map((p, i) => {
    const rng = mulberry32(900 + i * 29);
    const owner = FINALE_ITEMS.find((f) => f.idx === p.idx);
    const cells = SLIDES[p.idx].cells;
    return {
      ...p, qShow: owner ? owner.q1 - 0.04 : 0.4, cell: cells[i % cells.length],
      phaseX: rng() * Math.PI * 2, phaseY: rng() * Math.PI * 2, phaseR: rng() * Math.PI * 2,
      rxBase: (rng() - 0.5) * 0.45, ryBase: (rng() - 0.5) * 0.45, rzBase: rng() * Math.PI * 2,
      bendX: 0.16 + rng() * 0.1, bendY: (rng() - 0.5) * 0.12,
    };
  });

  // DOM references
  const mainEl = document.getElementById("main");
  const stageEl = document.getElementById("stage");
  const canvas = document.getElementById("gl-canvas");
  const introLogoEl = document.getElementById("intro-logo");
  const navEl = document.getElementById("site-nav");
  const heroLayerEl = document.getElementById("hero-layer");
  const heroLabelEl = document.getElementById("hero-label");
  const hlEls = [
    document.getElementById("hl-1"),
    document.getElementById("hl-2"),
    document.getElementById("hl-3"),
  ];
  const heroSubEl = document.getElementById("hero-sub");
  const heroCtaEl = document.getElementById("hero-cta");
  const heroCompEl = document.getElementById("hero-composition");
  const compValueEl = document.getElementById("comp-value");
  const slideNumEl = document.getElementById("slide-num");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const finaleLayerEl = document.getElementById("finale-layer");
  const finaleH1El = document.getElementById("finale-h1");
  const finaleH2El = document.getElementById("finale-h2");

  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
    preserveDrawingBuffer: false,
  });
  if (!gl) {
    stageEl.style.background = CREAM_HEX;
    return;
  }

  const anisoExt =
    gl.getExtension("EXT_texture_filter_anisotropic") ||
    gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
  const maxAniso = anisoExt ? Math.min(4, gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;

  gl.clearColor(CREAM_RGB[0], CREAM_RGB[1], CREAM_RGB[2], 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const compileShader = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(sh));
    }
    return sh;
  };

  const createProgram = (vsSrc, fsSrc) => {
    const p = gl.createProgram();
    gl.attachShader(p, compileShader(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(p));
    }
    return p;
  };

  const getUniforms = (prog, names) => {
    const out = {};
    for (const n of names) out[n] = gl.getUniformLocation(prog, n);
    return out;
  };

  // Shared fullscreen quad
  const quadVAO = gl.createVertexArray();
  gl.bindVertexArray(quadVAO);
  const quadVBO = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  // 1. Background + Vignette + Reveal Circle + Finale Floor Shade
  const bgProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    out vec2 vUv;
    uniform vec2 uRes;
    uniform float uYOffset;
    void main() {
      vUv = aPos;
      vec2 px = vec2(aPos.x * uRes.x, aPos.y * uRes.y + uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform vec2 uRes;
    uniform vec3 uColorA;
    uniform vec3 uColorB;
    uniform float uDarkA;
    uniform float uDarkB;
    uniform vec2 uRevealCenter;
    uniform float uRevealR;
    uniform float uRimWidth;
    uniform float uIsFinale;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    vec3 applyVignette(vec3 c, float darkFactor, vec2 uv) {
      float aspect = max(0.3, uRes.x / max(1.0, uRes.y));
      vec2 d = (uv - vec2(0.5, 0.42)) * vec2(aspect * 0.85, 1.08);
      float dist = length(d);
      float bright = (1.0 - smoothstep(0.0, 0.62, dist)) * 0.03;
      float edge = smoothstep(0.22, 1.08, dist);
      float darken = edge * mix(0.036, 0.11, darkFactor);
      return clamp(c * (1.0 + bright - darken), 0.0, 1.0);
    }

    void main() {
      vec3 colA = applyVignette(uColorA, uDarkA, vUv);
      vec3 col = colA;

      if (uRevealR >= 0.0) {
        vec2 p = vUv * uRes;
        float dist = length(p - uRevealCenter);
        vec3 colB = applyVignette(uColorB, uDarkB, vUv);
        float edge = smoothstep(uRevealR + 1.5, uRevealR - 1.5, dist);
        float rimDist = dist - uRevealR;
        float rim = smoothstep(uRimWidth, 0.0, rimDist) * smoothstep(-2.0, 3.0, rimDist);
        vec3 rimColor = mix(colB, vec3(1.0, 0.96, 0.92), 0.38);
        col = mix(colA, colB, edge);
        col = mix(col, rimColor, rim * 0.55);
      }

      if (uIsFinale > 0.5) {
        vec2 fd = (vUv - vec2(0.5, 0.96)) / vec2(0.68, 0.16);
        float r = clamp(length(fd), 0.0, 1.0);
        float shade = pow(max(1e-5, 1.0 - r), 1.7) * step(r, 0.999) * 0.10;
        col = mix(col, vec3(0.25, 0.12, 0.16), shade);
      }

      float n = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
      fragColor = vec4(clamp(col + n, 0.0, 1.0), 1.0);
    }`
  );
  const bgU = getUniforms(bgProg, ["uRes", "uYOffset", "uColorA", "uColorB", "uDarkA", "uDarkB", "uRevealCenter", "uRevealR", "uRimWidth", "uIsFinale"]);

  // 2. Soft Ellipse Shadow
  const shadowProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    out vec2 vLocal;
    uniform vec2 uRes;
    uniform vec2 uCenter;
    uniform vec2 uRadii;
    uniform float uYOffset;
    void main() {
      vLocal = aPos * 2.0 - 1.0;
      vec2 px = uCenter + vLocal * uRadii + vec2(0.0, uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vLocal;
    out vec4 fragColor;
    uniform vec3 uColor;
    uniform float uAlpha;
    void main() {
      float d = clamp(length(vLocal), 0.0, 1.0);
      float a = pow(max(1e-5, 1.0 - d), 1.7) * (1.0 - smoothstep(0.96, 1.0, d)) * uAlpha;
      fragColor = vec4(uColor * a, a);
    }`
  );
  const shadowU = getUniforms(shadowProg, ["uRes", "uCenter", "uRadii", "uYOffset", "uColor", "uAlpha"]);

  // 3. Lavender Light Rays
  const raysProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    out vec2 vUv;
    uniform vec2 uRes;
    uniform float uYOffset;
    void main() {
      vUv = aPos;
      vec2 px = vec2(aPos.x * uRes.x, aPos.y * uRes.y + uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform vec2 uRes;
    uniform vec2 uCenter;
    uniform float uAngle;
    uniform float uAlpha;
    void main() {
      vec2 p = vUv * uRes - uCenter;
      float r = length(p) / max(1.0, max(uRes.x, uRes.y) * 0.65);
      float theta = atan(p.y, p.x) + uAngle;
      float c1 = max(1e-5, cos(theta * 8.0));
      float s1 = max(1e-5, sin(theta * 8.0 + 0.5));
      float ray = (pow(c1, 6.0) * step(0.0, cos(theta * 8.0))) * 0.65 +
                  (pow(s1, 8.0) * step(0.0, sin(theta * 8.0 + 0.5))) * 0.35;
      float fall = smoothstep(0.04, 0.25, r) * (1.0 - smoothstep(0.28, 1.05, r));
      float a = ray * fall * uAlpha;
      vec3 col = vec3(0.95, 0.90, 1.0);
      fragColor = vec4(col * a, a);
    }`
  );
  const raysU = getUniforms(raysProg, ["uRes", "uYOffset", "uCenter", "uAngle", "uAlpha"]);

  // 4. Sprite / Bouquet / Giant Word Shader
  const spriteProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    out vec2 vUv;
    uniform vec2 uRes;
    uniform vec2 uPivotPx;
    uniform vec2 uSize;
    uniform vec2 uPivotUv;
    uniform float uRot;
    uniform float uYOffset;
    void main() {
      vUv = aPos;
      vec2 local = (aPos - uPivotUv) * uSize;
      float c = cos(uRot);
      float s = sin(uRot);
      vec2 rotated = vec2(local.x * c - local.y * s, local.x * s + local.y * c);
      vec2 px = uPivotPx + rotated + vec2(0.0, uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uTex;
    uniform float uAlpha;
    uniform float uBlur;
    uniform float uSpread;
    uniform vec3 uTint;
    uniform float uUseTint;
    void main() {
      vec4 col;
      if (uSpread > 0.0005) {
        float sp = uSpread;
        vec4 s0 = texture(uTex, vUv, uBlur);
        vec4 s1 = texture(uTex, clamp(vUv + vec2(sp, 0.0), 0.0, 1.0), uBlur + 0.5);
        vec4 s2 = texture(uTex, clamp(vUv + vec2(-sp, 0.0), 0.0, 1.0), uBlur + 0.5);
        vec4 s3 = texture(uTex, clamp(vUv + vec2(0.0, sp * 0.8), 0.0, 1.0), uBlur + 0.5);
        vec4 s4 = texture(uTex, clamp(vUv + vec2(0.0, -sp * 0.8), 0.0, 1.0), uBlur + 0.5);
        col = (s0 * 1.4 + s1 + s2 + s3 + s4) / 5.4;
      } else if (uBlur > 0.08) {
        float o = uBlur * 0.0028;
        col = texture(uTex, vUv, uBlur) * 0.36
            + texture(uTex, clamp(vUv + vec2( o,  0.0), 0.0, 1.0), uBlur) * 0.16
            + texture(uTex, clamp(vUv + vec2(-o,  0.0), 0.0, 1.0), uBlur) * 0.16
            + texture(uTex, clamp(vUv + vec2( 0.0,  o * 0.8), 0.0, 1.0), uBlur) * 0.16
            + texture(uTex, clamp(vUv + vec2( 0.0, -o * 0.8), 0.0, 1.0), uBlur) * 0.16;
      } else {
        col = texture(uTex, vUv);
      }
      if (uUseTint > 0.5) {
        float a = col.a * uAlpha;
        fragColor = vec4(uTint * a, a);
      } else {
        fragColor = col * uAlpha;
      }
    }`
  );
  const spriteU = getUniforms(spriteProg, ["uRes", "uPivotPx", "uSize", "uPivotUv", "uRot", "uYOffset", "uTex", "uAlpha", "uBlur", "uSpread", "uTint", "uUseTint"]);

  // 5. Intro 70% FBO Composite Shader
  const compProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    out vec2 vUv;
    uniform vec2 uRes;
    uniform float uYOffset;
    void main() {
      vUv = vec2(aPos.x, 1.0 - aPos.y);
      vec2 px = vec2(aPos.x * uRes.x, aPos.y * uRes.y + uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    out vec4 fragColor;
    uniform sampler2D uTex;
    uniform float uAlpha;
    void main() {
      fragColor = texture(uTex, vUv) * uAlpha;
    }`
  );
  const compU = getUniforms(compProg, ["uRes", "uYOffset", "uTex", "uAlpha"]);

  // 6. Instanced 8x8 Bent 3D Petal Shader with 8-slot VAO/VBO pool (eliminates mid-frame buffer overwrite glitches)
  const PETAL_SEGS = 8;
  const petalVerts = [];
  const petalIdx = [];
  for (let r = 0; r <= PETAL_SEGS; r++) {
    for (let c = 0; c <= PETAL_SEGS; c++) {
      petalVerts.push(c / PETAL_SEGS, r / PETAL_SEGS);
    }
  }
  for (let r = 0; r < PETAL_SEGS; r++) {
    for (let c = 0; c < PETAL_SEGS; c++) {
      const a = r * (PETAL_SEGS + 1) + c;
      const b = a + 1;
      const d = a + (PETAL_SEGS + 1);
      const e = d + 1;
      petalIdx.push(a, b, d, b, e, d);
    }
  }

  const PETAL_STRIDE_FLOATS = 17;
  const MAX_PETALS = 128;
  const petalInstanceData = new Float32Array(MAX_PETALS * PETAL_STRIDE_FLOATS);
  const petalGridVBO = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, petalGridVBO);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(petalVerts), gl.STATIC_DRAW);
  const petalIBO = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, petalIBO);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(petalIdx), gl.STATIC_DRAW);

  const PETAL_POOL_SIZE = 10;
  const petalPool = [];
  let petalPoolCursor = 0;
  const strideBytes = PETAL_STRIDE_FLOATS * 4;

  for (let i = 0; i < PETAL_POOL_SIZE; i++) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, petalGridVBO);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, petalIBO);

    const instVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instVBO);
    gl.bufferData(gl.ARRAY_BUFFER, petalInstanceData.byteLength, gl.DYNAMIC_DRAW);

    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, strideBytes, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 3, gl.FLOAT, false, strideBytes, 16);
    gl.vertexAttribDivisor(2, 1);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, strideBytes, 28);
    gl.vertexAttribDivisor(3, 1);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, strideBytes, 44);
    gl.vertexAttribDivisor(4, 1);
    gl.enableVertexAttribArray(5);
    gl.vertexAttribPointer(5, 2, gl.FLOAT, false, strideBytes, 60);
    gl.vertexAttribDivisor(5, 1);
    petalPool.push({ vao, instVBO });
  }

  const petalProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aGrid;
    layout(location=1) in vec4 aPosSize;
    layout(location=2) in vec3 aRot;
    layout(location=3) in vec4 aBend;
    layout(location=4) in vec4 aUVRect;
    layout(location=5) in vec2 aBlurBase;

    uniform vec2 uRes;
    uniform float uYOffset;
    uniform float uPerspScale;

    out vec2 vUv;
    out float vShade;
    out float vAlpha;
    out float vBlur;
    out float vBaseDark;

    vec3 rotate3(vec3 p, vec3 r) {
      float cx = cos(r.x), sx = sin(r.x);
      float cy = cos(r.y), sy = sin(r.y);
      float cz = cos(r.z), sz = sin(r.z);
      p = vec3(p.x, p.y * cx + p.z * sx, -p.y * sx + p.z * cx);
      p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
      p = vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
      return p;
    }

    void main() {
      float u = aGrid.x;
      float v = aGrid.y;
      float hinge = aBend.z;

      vec3 local;
      vec3 nLocal;
      if (hinge > 0.5) {
        float lx = u - 0.5;
        float ly = v - 1.0;
        float tip = 1.0 - v;
        float lz = aBend.x * lx * lx + aBend.y * tip * tip;
        local = vec3(lx * aPosSize.z, ly * aPosSize.w, lz * aPosSize.w);
        float dx = 2.0 * aBend.x * lx * (aPosSize.w / max(1.0, aPosSize.z));
        float dy = -2.0 * aBend.y * tip;
        nLocal = normalize(vec3(-dx, -dy, 1.0));
        vBaseDark = mix(aBlurBase.y, 1.0, smoothstep(0.0, 0.72, tip));
      } else {
        float lx = u - 0.5;
        float ly = v - 0.5;
        float lz = aBend.x * lx * lx + aBend.y * ly * ly;
        local = vec3(lx * aPosSize.z, ly * aPosSize.w, lz * aPosSize.z);
        float dx = 2.0 * aBend.x * lx;
        float dy = 2.0 * aBend.y * ly;
        nLocal = normalize(vec3(-dx, -dy, 1.0));
        vBaseDark = 1.0;
      }

      vec3 p = rotate3(local, aRot);
      vec3 n = normalize(rotate3(nLocal, aRot));
      if (n.z < 0.0) n = -n;

      float zScaled = p.z / max(0.25, uPerspScale);
      float persp = 1.0 / max(0.35, 1.0 - zScaled / 1800.0);
      vec2 screenPx = aPosSize.xy + p.xy * persp + vec2(0.0, uYOffset);

      vec3 lightDir = normalize(vec3(-0.52, -0.64, 0.56));
      float ndl = clamp(dot(n, lightDir), 0.0, 1.0);
      vShade = 0.90 + 0.16 * ndl;

      vUv = vec2(mix(aUVRect.x, aUVRect.z, u), mix(aUVRect.y, aUVRect.w, v));
      vAlpha = aBend.w;
      vBlur = aBlurBase.x;

      vec2 clip = (screenPx / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    in float vShade;
    in float vAlpha;
    in float vBlur;
    in float vBaseDark;
    out vec4 fragColor;
    uniform sampler2D uTex;
    void main() {
      vec4 tex = texture(uTex, vUv, vBlur);
      float a = tex.a * vAlpha;
      if (a < 0.002) discard;
      fragColor = vec4(tex.rgb * vShade * vBaseDark * vAlpha, a);
    }`
  );
  const petalU = getUniforms(petalProg, ["uRes", "uYOffset", "uPerspScale", "uTex"]);

  // 7. Knitted Ribbon Shader with separate back & front VAO/VBOs (eliminates mid-frame overwrite flicker)
  const MAX_RIBBON_VERTS = 1600;
  const RIBBON_STRIDE = 6;
  const ribbonBackData = new Float32Array(MAX_RIBBON_VERTS * RIBBON_STRIDE);
  const ribbonFrontData = new Float32Array(MAX_RIBBON_VERTS * RIBBON_STRIDE);

  const makeRibbonBuffer = () => {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, ribbonBackData.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 8);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 24, 16);
    return { vao, vbo };
  };
  const ribbonBackBuf = makeRibbonBuffer();
  const ribbonFrontBuf = makeRibbonBuffer();

  const ribbonProg = createProgram(
    `#version 300 es
    layout(location=0) in vec2 aPos;
    layout(location=1) in vec2 aUv;
    layout(location=2) in vec2 aShadeFade;
    uniform vec2 uRes;
    uniform float uYOffset;
    out vec2 vUv;
    out vec2 vShadeFade;
    void main() {
      vUv = aUv;
      vShadeFade = aShadeFade;
      vec2 px = aPos + vec2(0.0, uYOffset);
      vec2 clip = (px / uRes) * 2.0 - 1.0;
      gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    }`,
    `#version 300 es
    precision highp float;
    in vec2 vUv;
    in vec2 vShadeFade;
    out vec4 fragColor;
    uniform sampler2D uKnit;
    uniform vec3 uColor;
    void main() {
      vec3 k = texture(uKnit, vUv).rgb;
      float luma = dot(k, vec3(0.299, 0.587, 0.114));
      float weave = 0.72 + luma * 0.44;
      float edge = abs(vUv.y - 0.5) * 2.0;
      float edgeDark = 1.0 - smoothstep(0.68, 1.0, edge) * 0.26;
      float a = vShadeFade.y;
      if (a < 0.002) discard;
      vec3 rgb = uColor * weave * edgeDark * vShadeFade.x;
      fragColor = vec4(rgb * a, a);
    }`
  );
  const ribbonU = getUniforms(ribbonProg, ["uRes", "uYOffset", "uKnit", "uColor"]);

  // Textures
  const createFallbackTex = (repeat = false) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };

  const textures = {};
  for (const k of Object.keys(ASSET_URLS)) textures[k] = createFallbackTex(k === "knit");

  const uploadTexture = (source, key, repeat = false) => {
    const tex = textures[key] || gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (anisoExt) gl.texParameterf(gl.TEXTURE_2D, anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, maxAniso);
    textures[key] = tex;
  };

  const loadedImages = {};
  const loadImage = (key, url) =>
    new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.decoding = "async";
      img.onload = () => {
        const finish = () => {
          loadedImages[key] = img;
          uploadTexture(img, key, key === "knit");
          resolve(true);
        };
        if (img.decode) img.decode().then(finish, finish);
        else finish();
      };
      img.onerror = () => resolve(false);
      img.src = url;
    });

  const wordTextures = [];
  const buildWordTextures = () => {
    for (let i = 0; i < SLIDES.length; i++) {
      const word = SLIDES[i].word;
      const c = document.createElement("canvas");
      const ctx = c.getContext("2d");
      const fontSize = 260;
      ctx.font = `italic 300 ${fontSize}px "Newsreader", Georgia, serif`;
      const tracking = -0.02 * fontSize;
      const hasLS = "letterSpacing" in ctx;
      if (hasLS) ctx.letterSpacing = `${tracking}px`;
      const rawW = ctx.measureText(word).width;
      const padX = Math.ceil(fontSize * 0.22);
      const padY = Math.ceil(fontSize * 0.3);
      const cw = Math.max(64, Math.ceil(rawW + padX * 2));
      const ch = Math.max(64, Math.ceil(fontSize * 1.15 + padY));
      c.width = cw;
      c.height = ch;

      ctx.font = `italic 300 ${fontSize}px "Newsreader", Georgia, serif`;
      if (hasLS) ctx.letterSpacing = `${tracking}px`;
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(word, cw * 0.5, ch * 0.52);

      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      wordTextures[i] = { tex, w: cw, h: ch, rawW, fontSize };
    }
  };

  // Intro 70% resolution FBO
  const introFBO = gl.createFramebuffer();
  const introTex = gl.createTexture();
  let introW = 0;
  let introH = 0;
  const resizeIntroFBO = (cw, ch) => {
    const nw = Math.max(1, Math.round(cw * 0.7));
    const nh = Math.max(1, Math.round(ch * 0.7));
    if (nw === introW && nh === introH) return;
    introW = nw;
    introH = nh;
    gl.bindTexture(gl.TEXTURE_2D, introTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, nw, nh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, introFBO);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, introTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  // Stage sizing & quality factor
  let W = 0;
  let H = 0;
  let u = 1;
  let portrait = false;
  let dpr = 1;
  let quality = 1.0;

  const frameTimes = new Float32Array(90);
  let frameIdx = 0;
  let frameCount = 0;

  let ready = false;
  let introActive = false;
  let introStart = 0;
  let currentIdx = 0;
  let transition = null;
  let pendingDir = 0;
  let lastSettleTime = 0;
  let smoothScroll = 0;
  let scrollVel = 0;
  let glideAnim = null;
  let dragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragPointerId = null;
  let displayedSlideIdx = 0;

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = reducedMotionQuery.matches;

  // Draw helpers
  const getHeroBouquetMetrics = () => {
    if (portrait) {
      const topLimit = Math.max(60, 60 * u);
      const copyBottom = Math.max(62, 74 * u);
      const approxCopyH = 11 + 9 * u + 42 * u * 3.1 + 15 * u + Math.max(12, 14.5 * u) * 1.4 + 5 * u + 20;
      const bottomLimit = H - (copyBottom + approxCopyH + 14 * u);
      const availH = Math.max(160, bottomLimit - topLimit);
      const bH = Math.min(availH, W * 1.16);
      const bW = bH * 0.8;
      const cx = W * 0.5;
      const cy = bottomLimit - bH * 0.5;
      return { cx, cy, bW, bH, shadowY: bottomLimit - 4 * u, topY: cy - bH * 0.5 };
    }
    const bH = 694 * u;
    const bW = bH * 0.8;
    const cx = W * 0.495;
    const cy = H - (74 * u + 0.484 * bH);
    return { cx, cy, bW, bH, shadowY: H - 70 * u, topY: cy - bH * 0.5 };
  };

  const getRestingPetalPos = (rp, bMetrics) => {
    if (portrait) {
      return {
        x: rp.x * W,
        y: lerp(Math.max(46, 56 * u), Math.max(bMetrics.topY + bMetrics.bH * 0.52, H * 0.44), rp.y),
        size: rp.size * 0.78 * u,
      };
    }
    return { x: rp.x * W, y: rp.y * H, size: rp.size * u };
  };

  const drawBg = (yOffset, colorA, darkA, colorB, darkB, revealCenter, revealR, rimW, isFinale) => {
    gl.useProgram(bgProg);
    gl.bindVertexArray(quadVAO);
    gl.uniform2f(bgU.uRes, W, H);
    gl.uniform1f(bgU.uYOffset, yOffset);
    gl.uniform3f(bgU.uColorA, colorA[0], colorA[1], colorA[2]);
    gl.uniform1f(bgU.uDarkA, darkA);
    gl.uniform3f(bgU.uColorB, colorB[0], colorB[1], colorB[2]);
    gl.uniform1f(bgU.uDarkB, darkB);
    gl.uniform2f(bgU.uRevealCenter, revealCenter[0], revealCenter[1]);
    gl.uniform1f(bgU.uRevealR, revealR);
    gl.uniform1f(bgU.uRimWidth, rimW);
    gl.uniform1f(bgU.uIsFinale, isFinale ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const drawShadow = (yOffset, cx, cy, rx, ry, color, alpha) => {
    if (alpha <= 0.002) return;
    gl.useProgram(shadowProg);
    gl.bindVertexArray(quadVAO);
    gl.uniform2f(shadowU.uRes, W, H);
    gl.uniform2f(shadowU.uCenter, cx, cy);
    gl.uniform2f(shadowU.uRadii, rx, ry);
    gl.uniform1f(shadowU.uYOffset, yOffset);
    gl.uniform3f(shadowU.uColor, color[0], color[1], color[2]);
    gl.uniform1f(shadowU.uAlpha, alpha);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const drawLavenderRays = (yOffset, cx, cy, angle, alpha) => {
    if (alpha <= 0.002) return;
    gl.useProgram(raysProg);
    gl.bindVertexArray(quadVAO);
    gl.uniform2f(raysU.uRes, W, H);
    gl.uniform1f(raysU.uYOffset, yOffset);
    gl.uniform2f(raysU.uCenter, cx, cy);
    gl.uniform1f(raysU.uAngle, angle);
    gl.uniform1f(raysU.uAlpha, alpha);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const drawSprite = (tex, yOffset, pivotPxX, pivotPxY, w, h, pivU, pivV, rot, alpha, blur = 0, spread = 0, tint = null) => {
    if (alpha <= 0.002) return;
    gl.useProgram(spriteProg);
    gl.bindVertexArray(quadVAO);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(spriteU.uTex, 0);
    gl.uniform2f(spriteU.uRes, W, H);
    gl.uniform2f(spriteU.uPivotPx, pivotPxX, pivotPxY);
    gl.uniform2f(spriteU.uSize, w, h);
    gl.uniform2f(spriteU.uPivotUv, pivU, pivV);
    gl.uniform1f(spriteU.uRot, rot);
    gl.uniform1f(spriteU.uYOffset, yOffset);
    gl.uniform1f(spriteU.uAlpha, alpha);
    gl.uniform1f(spriteU.uBlur, blur);
    gl.uniform1f(spriteU.uSpread, spread);
    if (tint) {
      gl.uniform1f(spriteU.uUseTint, 1);
      gl.uniform3f(spriteU.uTint, tint[0], tint[1], tint[2]);
    } else {
      gl.uniform1f(spriteU.uUseTint, 0);
      gl.uniform3f(spriteU.uTint, 1, 1, 1);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const drawGiantWord = (slideIdx, yOffset, shiftX, alpha, bMetrics) => {
    const wt = wordTextures[slideIdx];
    if (!wt || alpha <= 0.002) return;
    const slide = SLIDES[slideIdx];
    const textAlpha = (slide.dark ? 0.2 : 0.1) * alpha;
    if (portrait) {
      const scale = (W * 0.94) / Math.max(1, wt.rawW);
      drawSprite(
        wt.tex, yOffset, W * 0.5 + shiftX,
        Math.max(bMetrics.topY + bMetrics.bH * 0.06, 78 * u),
        wt.w * scale, wt.h * scale, 0.5, 0.5, 0, textAlpha, 0, 0, slide.text
      );
    } else {
      const scale = Math.min((900 * u) / Math.max(1, wt.rawW), (310 * u) / wt.fontSize);
      drawSprite(
        wt.tex, yOffset, W * 0.492 + shiftX, H * 0.215,
        wt.w * scale, wt.h * scale, 0.5, 0.5, 0, textAlpha, 0, 0, slide.text
      );
    }
  };

  let petalCount = 0;
  const beginPetals = () => { petalCount = 0; };
  const pushPetal = (x, y, sizeW, sizeH, rx, ry, rz, bendX, bendY, hingeMode, alpha, uv, blur = 0, baseDark = 1.0) => {
    if (petalCount >= MAX_PETALS || alpha <= 0.002) return;
    const o = petalCount * PETAL_STRIDE_FLOATS;
    petalInstanceData[o] = x;
    petalInstanceData[o + 1] = y;
    petalInstanceData[o + 2] = sizeW;
    petalInstanceData[o + 3] = sizeH;
    petalInstanceData[o + 4] = rx;
    petalInstanceData[o + 5] = ry;
    petalInstanceData[o + 6] = rz;
    petalInstanceData[o + 7] = bendX;
    petalInstanceData[o + 8] = bendY;
    petalInstanceData[o + 9] = hingeMode;
    petalInstanceData[o + 10] = alpha;
    petalInstanceData[o + 11] = uv[0];
    petalInstanceData[o + 12] = uv[1];
    petalInstanceData[o + 13] = uv[2];
    petalInstanceData[o + 14] = uv[3];
    petalInstanceData[o + 15] = Math.min(1.4, blur);
    petalInstanceData[o + 16] = baseDark;
    petalCount++;
  };
  const flushPetals = (tex, yOffset, perspScale = 1.0) => {
    if (petalCount === 0) return;
    const slot = petalPool[petalPoolCursor];
    petalPoolCursor = (petalPoolCursor + 1) % PETAL_POOL_SIZE;

    gl.useProgram(petalProg);
    gl.bindVertexArray(slot.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, slot.instVBO);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, petalInstanceData.subarray(0, petalCount * PETAL_STRIDE_FLOATS));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(petalU.uTex, 0);
    gl.uniform2f(petalU.uRes, W, H);
    gl.uniform1f(petalU.uYOffset, yOffset);
    gl.uniform1f(petalU.uPerspScale, perspScale);
    gl.drawElementsInstanced(gl.TRIANGLES, petalIdx.length, gl.UNSIGNED_SHORT, 0, petalCount);
  };

  const drawBouquet = (slideIdx, yOffset, cx, cy, bW, bH, rot, alpha, blur = 0, spread = 0) => {
    const slide = SLIDES[slideIdx];
    const [bx, by] = slide.bow;
    drawSprite(
      textures[slide.key], yOffset,
      cx + (bx - 0.5) * bW, cy + (by - 0.5) * bH,
      bW, bH, bx, by, rot, alpha, blur, spread, null
    );
  };

  const getSlideShadowColor = (slide) =>
    slide.dark
      ? { color: [0.14, 0.03, 0.08], alpha: 0.42 }
      : { color: mixRgb(slide.bg, [0.25, 0.12, 0.16], 0.75), alpha: 0.3 };

  // Knitted ribbon build & back/front split
  let ribbonBackCount = 0;
  let ribbonFrontCount = 0;
  const ribbonPts = [];

  const pushTri = (arr, count, p0, p1, p2) => {
    if (count + 3 > MAX_RIBBON_VERTS) return count;
    let o = count * RIBBON_STRIDE;
    arr[o++] = p0.x; arr[o++] = p0.y; arr[o++] = p0.u; arr[o++] = p0.v; arr[o++] = p0.sh; arr[o++] = p0.f;
    arr[o++] = p1.x; arr[o++] = p1.y; arr[o++] = p1.u; arr[o++] = p1.v; arr[o++] = p1.sh; arr[o++] = p1.f;
    arr[o++] = p2.x; arr[o++] = p2.y; arr[o++] = p2.u; arr[o++] = p2.v; arr[o++] = p2.sh; arr[o++] = p2.f;
    return count + 3;
  };

  const lerpPt = (a, b, t) => ({
    x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t),
    u: lerp(a.u, b.u, t), v: lerp(a.v, b.v, t),
    sh: lerp(a.sh, b.sh, t), f: lerp(a.f, b.f, t), d: lerp(a.d, b.d, t),
  });

  const buildRibbon = (t, dir, oldIdx, newIdx, bMetrics) => {
    ribbonBackCount = 0;
    ribbonFrontCount = 0;
    if (t < 0.34 || t >= 1.7) return null;

    const pDraw = out3(seg(t, 0.34, 0.62));
    const pWind = smooth(seg(t, 0.56, 1.2));
    const pRy = smooth(seg(t, 0.56, 0.95));
    const pTail = smooth(seg(t, 0.98, 1.7));

    const DEG = Math.PI / 180;
    const sStartBase = -82 * DEG;
    const sLead = sStartBase + 164 * DEG * pDraw + 500 * DEG * pWind;
    const sTail = sStartBase + (sLead - sStartBase) * pTail;
    if (sLead - sTail < 0.015) return null;

    const oldSlide = SLIDES[oldIdx];
    const newSlide = SLIDES[newIdx];
    const bowX = bMetrics.cx + (newSlide.bow[0] - 0.5) * bMetrics.bW;
    const bowY = bMetrics.cy + (newSlide.bow[1] - 0.5) * bMetrics.bH;
    const uRib = portrait ? bMetrics.bH / 694 : u;
    const baseWidth = 23 * uRib;

    const N = 260;
    ribbonPts.length = 0;
    for (let i = 0; i < N; i++) {
      const frac = i / (N - 1);
      const s = lerp(sTail, sLead, frac);
      const climbProg = clamp((s - 82 * DEG) / (500 * DEG), 0, 1);
      const rx = 392 * uRib * (1 - 0.1 * climbProg);
      const ry = lerp(-34, 78, pRy) * uRib;
      const climb = climbProg * 0.47 * bMetrics.bH;
      const ripple = Math.sin(s * 3.8 - t * 6.5) * 3.5 * Math.min(1.15, Math.max(0.75, uRib));
      const x = bowX + Math.sin(s) * dir * rx;
      const y = bowY + Math.cos(s) * ry - climb + ripple;
      const d = Math.cos(s);
      const endDist = Math.min(frac, 1 - frac);
      const taper = smooth(clamp(endDist / 0.055, 0, 1));
      const fade = smooth(clamp(endDist / 0.025, 0, 1));
      const depthShade = 0.84 + 0.18 * (d * 0.5 + 0.5);
      // Lock knit texture UV to spiral angle so stitches do not swim as tail chases head
      ribbonPts.push({ x, y, d, uCoord: (s - sStartBase) * 3.1, taper, fade, depthShade });
    }

    const leftVerts = [];
    const rightVerts = [];
    for (let i = 0; i < N; i++) {
      const pPrev = ribbonPts[Math.max(0, i - 1)];
      const pNext = ribbonPts[Math.min(N - 1, i + 1)];
      const p = ribbonPts[i];
      let tx = pNext.x - pPrev.x;
      let ty = pNext.y - pPrev.y;
      const tl = Math.hypot(tx, ty) || 1;
      tx /= tl; ty /= tl;
      const nx = -ty;
      const ny = tx;
      const halfW = baseWidth * 0.5 * (0.28 + 0.72 * p.taper);
      const ndl = clamp(-(nx * -0.5 + ny * -0.85), -1, 1);
      const sh = p.depthShade + 0.08 * ndl;
      leftVerts.push({ x: p.x + nx * halfW, y: p.y + ny * halfW, u: p.uCoord, v: 0, sh, f: p.fade, d: p.d });
      rightVerts.push({ x: p.x - nx * halfW, y: p.y - ny * halfW, u: p.uCoord, v: 1, sh, f: p.fade, d: p.d });
    }

    for (let i = 0; i < N - 1; i++) {
      const l0 = leftVerts[i], r0 = rightVerts[i];
      const l1 = leftVerts[i + 1], r1 = rightVerts[i + 1];
      if (l0.d < 0 && l1.d < 0) {
        ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, l0, r0, l1);
        ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, r0, r1, l1);
      } else if (l0.d >= 0 && l1.d >= 0) {
        ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, l0, r0, l1);
        ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, r0, r1, l1);
      } else {
        const tSplit = clamp(l0.d / (l0.d - l1.d), 0, 1);
        const lm = lerpPt(l0, l1, tSplit);
        const rm = lerpPt(r0, r1, tSplit);
        if (l0.d < 0) {
          ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, l0, r0, lm);
          ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, r0, rm, lm);
          ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, lm, rm, l1);
          ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, rm, r1, l1);
        } else {
          ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, l0, r0, lm);
          ribbonFrontCount = pushTri(ribbonFrontData, ribbonFrontCount, r0, rm, lm);
          ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, lm, rm, l1);
          ribbonBackCount = pushTri(ribbonBackData, ribbonBackCount, rm, r1, l1);
        }
      }
    }

    const colorT = lerp(0.25, 1.0, smooth(seg(t, 0.34, 0.95)));
    return mixRgb(oldSlide.ribbon, newSlide.ribbon, colorT);
  };

  const drawRibbonPass = (bufObj, data, count, color, yOffset) => {
    if (count <= 0 || !color) return;
    gl.useProgram(ribbonProg);
    gl.bindVertexArray(bufObj.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, bufObj.vbo);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, count * RIBBON_STRIDE));
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures.knit);
    gl.uniform1i(ribbonU.uKnit, 0);
    gl.uniform2f(ribbonU.uRes, W, H);
    gl.uniform1f(ribbonU.uYOffset, yOffset);
    gl.uniform3f(ribbonU.uColor, color[0], color[1], color[2]);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  };

  const renderIntroToFBO = (t) => {
    if (introW < 1 || introH < 1) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, introFBO);
    gl.viewport(0, 0, introW, introH);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(CREAM_RGB[0], CREAM_RGB[1], CREAM_RGB[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const baseSize = Math.min(W, 1.3 * H);
    const diag = Math.hypot(W, H);
    const pGrow = seg(t, 0.35, 1.5);
    const growEase = 0.55 * in2(pGrow) + 0.45 * smooth(pGrow);
    const radius = lerp(0.115 * baseSize, 0.74 * diag, growEase);
    const spin = 0.22 * t;
    const cx = W * 0.5;
    const cy = H * 0.46;
    const pOpenGlobal = seg(t, 0.3, 1.3);

    beginPetals();
    for (let i = 0; i < INTRO_SPIRAL.length; i++) {
      const p = INTRO_SPIRAL[i];
      const openLocal = smooth(seg(pOpenGlobal, p.openDelay * 0.55, 0.52 + p.openDelay * 0.48));
      const rx = lerp(p.tiltClosed, p.tiltOpen, openLocal);
      const len = p.lengthFrac * radius;
      pushPetal(cx, cy, len * p.widthFrac, len, rx, 0, p.angle + spin, p.bendX, p.bendY, 1, 1.0, bigUV(p.cell), 0, p.baseDark);
    }
    for (let i = 0; i < INTRO_HEART.length; i++) {
      const p = INTRO_HEART[i];
      const openLocal = smooth(seg(pOpenGlobal, 0, 0.85));
      const rx = lerp(p.tiltClosed, p.tiltOpen, openLocal);
      const len = p.lengthFrac * radius;
      pushPetal(cx, cy, len * p.widthFrac, len, rx, 0, p.angle + spin * 1.1, p.bendX, p.bendY, 1, 1.0, bigUV(p.cell), 0, p.baseDark);
    }
    flushPetals(textures.big, 0, Math.max(0.55, radius / 420));

    beginPetals();
    const startRing = 0.215 * baseSize;
    const maxFlyDist = Math.max(W, H) * 0.78;
    for (let i = 0; i < INTRO_LOOSE.length; i++) {
      const lp = INTRO_LOOSE[i];
      const pFly = seg(t, lp.delay, 0.9 + lp.delay);
      if (pFly <= 0 || pFly >= 1) continue;
      const eFly = Math.pow(pFly, 1.25);
      const dist = startRing + eFly * maxFlyDist * lp.speedMul;
      const sz = lp.size * baseSize * (1 + eFly);
      const alpha = (1 - smooth(seg(pFly, 0.65, 1))) * smooth(seg(pFly, 0, 0.08));
      pushPetal(
        cx + Math.cos(lp.angle) * dist, cy + Math.sin(lp.angle) * dist,
        sz, sz, lp.rx0 + pFly * lp.tumbleX, lp.ry0 + pFly * lp.tumbleY, lp.rz0 + pFly * lp.tumbleZ,
        lp.bendX, lp.bendY, 0, alpha, bigUV(lp.cell), eFly * 1.35, 1.0
      );
    }
    flushPetals(textures.big, 0, Math.max(0.5, u));

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  const drawRestingPetals = (slideIdx, yOffset, time, bMetrics, frontOnly, alphaMul, dir = 1, staggerExit = false, staggerEnter = false, transT = 0) => {
    const list = SLIDE_RESTING[slideIdx];
    beginPetals();
    for (let i = 0; i < list.length; i++) {
      const rp = list[i];
      if (rp.front !== frontOnly) continue;
      const pos = getRestingPetalPos(rp, bMetrics);
      let px = pos.x;
      let py = pos.y;
      let a = alphaMul;

      if (staggerExit) {
        const pOut = in2(seg(transT, i * 0.025, 0.5 + i * 0.025));
        px -= dir * pOut * W * 1.15;
        a *= 1 - seg(pOut, 0.6, 1.0);
      } else if (staggerEnter) {
        const pIn = out3(seg(transT, 0.3 + i * 0.06, 1.25 + i * 0.06));
        px += dir * (1 - pIn) * W * 0.92;
        a *= smooth(seg(transT, 0.28 + i * 0.06, 0.52 + i * 0.06));
      }
      if (!reducedMotion) {
        px += Math.sin(time * rp.speed + rp.phaseX) * 13 * u;
        py += Math.sin(time * rp.speed * 0.92 + rp.phaseY) * 10 * u;
      }
      const rotDrift = reducedMotion ? 0 : Math.sin(time * 0.26 + rp.phaseR) * 0.14;
      pushPetal(
        px, py, pos.size, pos.size,
        rp.rxBase + rotDrift * 0.6, rp.ryBase + rotDrift * 0.5, rp.rzBase + rotDrift,
        rp.bendX, rp.bendY, 0, a, petalUV(rp.cell), rp.blur, 1.0
      );
    }
    flushPetals(textures.petals, yOffset, Math.max(0.5, u));
  };

  const drawBreezeBatch = (breezeList, transT, dir, yOffset, frontOnly) => {
    if (!breezeList) return;
    beginPetals();
    for (let i = 0; i < breezeList.length; i++) {
      const bp = breezeList[i];
      if (bp.front !== frontOnly) continue;
      const p = seg(transT, bp.start, bp.start + bp.dur);
      if (p <= 0 || p >= 1) continue;
      const sz = bp.size * u;
      const px = lerp(dir > 0 ? W + sz : -sz, dir > 0 ? -sz : W + sz, p);
      const py = bp.yBase * H + Math.sin(p * Math.PI * bp.waveFreq) * bp.waveAmp * H;
      const a = smooth(seg(p, 0, 0.08)) * (1 - smooth(seg(p, 0.9, 1)));
      pushPetal(
        px, py, sz, sz,
        bp.rx0 + p * bp.wx * Math.PI, bp.ry0 + p * bp.wy * Math.PI, bp.rz0 + p * bp.wz * Math.PI,
        bp.bendX, bp.bendY, 0, a, petalUV(bp.cell), 0, 1.0
      );
    }
    flushPetals(textures.petals, yOffset, Math.max(0.5, u));
  };

  const renderHero = (yOffset, time, transState, introState) => {
    const bMetrics = getHeroBouquetMetrics();
    const sway = reducedMotion ? 0 : Math.sin(time * 0.7) * 0.009;

    if (!transState) {
      const s = SLIDES[currentIdx];
      drawBg(yOffset, s.bg, s.dark ? 1 : 0, s.bg, s.dark ? 1 : 0, [0, 0], -1, 0, false);
      const sh = getSlideShadowColor(s);
      drawShadow(yOffset, bMetrics.cx, bMetrics.shadowY, bMetrics.bH * 0.42, bMetrics.bH * 0.05, sh.color, sh.alpha);
      drawGiantWord(currentIdx, yOffset, 0, 1.0, bMetrics);
      drawRestingPetals(currentIdx, yOffset, time, bMetrics, false, 1.0);

      let bAlpha = 1.0, bBlur = 0.0, bSpread = 0.0;
      if (introState && introState.active) {
        bAlpha = smooth(seg(introState.t, 1.7, 2.0));
        const pGather = smooth(seg(introState.t, 1.75, 2.3));
        bSpread = (1 - pGather) * 0.05;
        bBlur = (1 - pGather) * 2.1;
      }
      drawBouquet(currentIdx, yOffset, bMetrics.cx, bMetrics.cy, bMetrics.bW, bMetrics.bH, sway, bAlpha, bBlur, bSpread);
      drawRestingPetals(currentIdx, yOffset, time, bMetrics, true, 1.0);
      return;
    }

    const { fromIdx, toIdx, dir, t, breeze } = transState;
    const oldSlide = SLIDES[fromIdx];
    const newSlide = SLIDES[toIdx];
    const colA = mixRgb(oldSlide.bg, oldSlide.cool, smooth(seg(t, 0.06, 0.4)));
    const colB = mixRgb(newSlide.cool, newSlide.bg, smooth(seg(t, 0.85, 1.6)));

    let revealR = -1;
    const revCenter = [dir > 0 ? W : 0, H * 0.48];
    const maxRev = Math.hypot(W, H * 0.56) * 1.06;
    if (t >= 0.2) revealR = smooth(seg(t, 0.2, 0.7)) * maxRev;
    const rimW = 26 * u + Math.max(0, revealR) * 0.05;

    drawBg(yOffset, colA, oldSlide.dark ? 1 : 0, colB, newSlide.dark ? 1 : 0, revCenter, revealR, rimW, false);

    if (newSlide.key === "lavender") {
      const rayA = smooth(seg(t, 0.3, 0.7)) * (1 - smooth(seg(t, 1.0, 1.65))) * 0.13;
      drawLavenderRays(yOffset, bMetrics.cx, bMetrics.cy, time * 0.12, rayA);
    }

    const oldSh = getSlideShadowColor(oldSlide);
    const newSh = getSlideShadowColor(newSlide);
    const oldOutX = -dir * in2(seg(t, 0, 0.55)) * W * 0.2;
    const newInX = dir * (1 - out5(seg(t, 0.42, 1.45))) * W * 0.2;
    const oldAlpha = 1 - smooth(seg(t, 0.16, 0.54));
    const newAlpha = smooth(seg(t, 0.44, 0.74));

    drawShadow(yOffset, bMetrics.cx + oldOutX, bMetrics.shadowY, bMetrics.bH * 0.42, bMetrics.bH * 0.05, oldSh.color, oldSh.alpha * oldAlpha);
    drawShadow(yOffset, bMetrics.cx + newInX, bMetrics.shadowY, bMetrics.bH * 0.42, bMetrics.bH * 0.05, newSh.color, newSh.alpha * newAlpha);

    if (t < 0.34) drawGiantWord(fromIdx, yOffset, 0, 1 - smooth(seg(t, 0, 0.32)), bMetrics);
    if (t >= 0.5) drawGiantWord(toIdx, yOffset, dir * (1 - out3(seg(t, 0.5, 1.3))) * W * 0.06, smooth(seg(t, 0.5, 1.0)), bMetrics);

    if (t < 0.62) drawRestingPetals(fromIdx, yOffset, time, bMetrics, false, 1.0, dir, true, false, t);
    if (t >= 0.28) drawRestingPetals(toIdx, yOffset, time, bMetrics, false, 1.0, dir, false, true, t);
    drawBreezeBatch(breeze, t, dir, yOffset, false);

    const ribbonColor = buildRibbon(t, dir, fromIdx, toIdx, bMetrics);
    drawRibbonPass(ribbonBackBuf, ribbonBackData, ribbonBackCount, ribbonColor, yOffset);

    if (t < 0.56) {
      drawBouquet(fromIdx, yOffset, bMetrics.cx + oldOutX, bMetrics.cy, bMetrics.bW, bMetrics.bH, sway, oldAlpha, smooth(seg(t, 0.16, 0.54)) * 2.8, 0);
    }
    if (t >= 0.42) {
      drawBouquet(toIdx, yOffset, bMetrics.cx + newInX, bMetrics.cy, bMetrics.bW, bMetrics.bH, sway, newAlpha, (1 - smooth(seg(t, 0.44, 0.86))) * 2.6, 0);
    }

    drawRibbonPass(ribbonFrontBuf, ribbonFrontData, ribbonFrontCount, ribbonColor, yOffset);
    drawBreezeBatch(breeze, t, dir, yOffset, true);
    if (t < 0.62) drawRestingPetals(fromIdx, yOffset, time, bMetrics, true, 1.0, dir, true, false, t);
    if (t >= 0.28) drawRestingPetals(toIdx, yOffset, time, bMetrics, true, 1.0, dir, false, true, t);
  };

  const renderFinale = (yOffset, time, q) => {
    drawBg(yOffset, CREAM_RGB, 0, CREAM_RGB, 0, [0, 0], -1, 0, true);
    const spread = Math.min(W / Math.max(1, 1440 * u), 1.22);
    const shColor = mixRgb(CREAM_RGB, [0.25, 0.12, 0.16], 0.78);

    const getItemPos = (item) =>
      portrait
        ? { x: item.port.x * W, bottom: item.port.bottom * H, h: item.port.h * u }
        : { x: W * 0.5 + (item.x - 720) * u * spread, bottom: H * 0.5 + (item.bottom - 450) * u, h: item.h * u };

    const pGather = clamp(seg(q, -0.06, 0.2), 0, 1);
    if (pGather < 0.995) {
      const rosePos = getItemPos(FINALE_ITEMS[0]);
      const roseCy = rosePos.bottom - rosePos.h * 0.5;
      beginPetals();
      for (let i = 0; i < FINALE_GATHER_PETALS.length; i++) {
        const gp = FINALE_GATHER_PETALS[i];
        const eg = glide(pGather);
        const sz = gp.size * u;
        pushPetal(
          rosePos.x + Math.cos(gp.ang) * gp.dist * u * (1 - eg),
          roseCy + (Math.sin(gp.ang) * gp.dist * 0.7 + gp.yBias) * u * (1 - eg),
          sz, sz, gp.rx + pGather * 1.4, gp.ry + pGather * 1.2, gp.rz + pGather * 1.0,
          gp.bendX, gp.bendY, 0, (1 - smooth(seg(pGather, 0.55, 1))) * 0.95,
          petalUV(gp.cell), (1 - pGather) * 0.5, 1.0
        );
      }
      flushPetals(textures.petals, yOffset, Math.max(0.5, u));
    }

    for (let i = 0; i < FINALE_DRAW_ORDER.length; i++) {
      const item = FINALE_DRAW_ORDER[i];
      const raw = seg(q, item.q0, item.q1);
      if (raw <= 0.001) continue;
      const g = glide(raw);
      const alpha = smooth(seg(raw, 0, 0.5));
      const blur = (1 - smooth(seg(raw, 0, 0.55))) * 2.4;
      const scale = lerp(0.9, 1.0, g);
      const base = getItemPos(item);
      const bH = base.h * scale;
      const bW = bH * 0.8;

      let dx = 0, dy = 0, lean = 0;
      const travel = (1 - g) * base.h * 0.5;
      if (item.from === "below") dy = (1 - g) * base.h * 0.175;
      else if (item.from === "above") dy = -travel;
      else if (item.from === "left") { dx = -travel; lean = -0.05 * (1 - g); }
      else if (item.from === "right") { dx = travel; lean = 0.05 * (1 - g); }

      const sway = reducedMotion ? 0 : Math.sin(time * 0.65 + item.idx * 1.1) * 0.006;
      const cx = base.x + dx;
      const cy = base.bottom + dy - bH * 0.5;

      drawShadow(yOffset, cx, base.bottom - 2 * u, base.h * 0.3 * lerp(0.75, 1, g), base.h * 0.045, shColor, 0.36 * alpha);
      const slide = SLIDES[item.idx];
      const [bx, by] = slide.bow;
      drawSprite(
        textures[slide.key], yOffset,
        cx + (bx - 0.5) * bW, cy + (by - 0.5) * bH,
        bW, bH, bx, by, lean + sway, alpha, blur, 0, null
      );
    }

    beginPetals();
    for (let ii = 0; ii < FINALE_ITEMS.length; ii++) {
      const item = FINALE_ITEMS[ii];
      const dQ = q - item.q1;
      if (dQ < -0.13 || dQ > 0.13) continue;
      const puffP = seg(q, item.q1 - 0.13, item.q1 + 0.13);
      const alpha = smooth(seg(puffP, 0, 0.25)) * (1 - smooth(seg(puffP, 0.55, 1))) * 0.92;
      if (alpha <= 0.002) continue;
      const base = getItemPos(item);
      const centerY = base.bottom - base.h * 0.55;
      const puff = FINALE_PUFFS[ii];
      const ep = out3(puffP);
      for (let pi = 0; pi < puff.length; pi++) {
        const pf = puff[pi];
        const sz = pf.size * u;
        pushPetal(
          base.x + Math.cos(pf.ang) * pf.dist * u * ep,
          centerY + Math.sin(pf.ang) * pf.dist * 0.65 * u * ep + pf.sink * u * puffP * puffP,
          sz, sz, pf.rx + puffP * 1.1, pf.ry + puffP * 1.0, pf.rz + puffP * 1.3,
          pf.bendX, pf.bendY, 0, alpha, petalUV(pf.cell), 0.2, 1.0
        );
      }
    }
    for (let i = 0; i < FINALE_RESTING_PETALS.length; i++) {
      const rp = FINALE_RESTING_PETALS[i];
      const pShow = smooth(seg(q, rp.qShow - 0.08, rp.qShow + 0.08));
      if (pShow <= 0.002) continue;
      let px = rp.x * W;
      let py = rp.y * H;
      if (!reducedMotion) {
        px += Math.sin(time * 0.34 + rp.phaseX) * 9 * u;
        py += Math.sin(time * 0.3 + rp.phaseY) * 8 * u;
      }
      const rotDrift = reducedMotion ? 0 : Math.sin(time * 0.25 + rp.phaseR) * 0.12;
      const sz = rp.size * u * (portrait ? 0.8 : 1.0);
      pushPetal(
        px, py, sz, sz, rp.rxBase + rotDrift, rp.ryBase + rotDrift * 0.7, rp.rzBase + rotDrift,
        rp.bendX, rp.bendY, 0, pShow, petalUV(rp.cell), 0, 1.0
      );
    }
    flushPetals(textures.petals, yOffset, Math.max(0.5, u));
  };

  const renderScene = (time, introT, introState, q) => {
    if (W < 1 || H < 1) return;
    const heroShiftDev = clamp(Math.round(smoothScroll * dpr), 0, canvas.height);
    const heroShift = heroShiftDev / dpr;
    const heroYOffset = heroShiftDev <= 0 ? 0 : -heroShift;
    const finaleYOffset = heroShiftDev >= canvas.height ? 0 : H - heroShift;

    heroLayerEl.style.transform = `translate3d(0, ${heroYOffset}px, 0)`;
    finaleLayerEl.style.transform = `translate3d(0, ${finaleYOffset}px, 0)`;
    const heroHidden = heroShiftDev >= canvas.height;
    const finaleHidden = heroShiftDev <= 0;
    heroLayerEl.style.visibility = heroHidden ? "hidden" : "visible";
    heroLayerEl.setAttribute("aria-hidden", heroHidden ? "true" : "false");
    finaleLayerEl.style.visibility = finaleHidden ? "hidden" : "visible";
    finaleLayerEl.setAttribute("aria-hidden", finaleHidden ? "true" : "false");

    const h1In = smooth(seg(q, 0.5, 0.66));
    const h1Out = smooth(seg(q, 0.78, 0.86));
    finaleH1El.style.opacity = String(h1In * (1 - h1Out));
    finaleH1El.style.transform = `translate3d(0, ${(1 - h1In) * 30 * u - h1Out * 22 * u}px, 0)`;

    const h2In = smooth(seg(q, 0.84, 0.97));
    finaleH2El.style.opacity = String(h2In);
    finaleH2El.style.transform = `translate3d(0, ${(1 - h2In) * 30 * u}px, 0)`;

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.enable(gl.SCISSOR_TEST);

    const heroHDev = canvas.height - heroShiftDev;
    if (heroHDev > 0) {
      gl.scissor(0, heroShiftDev, canvas.width, heroHDev);
      renderHero(heroYOffset, time, transition, introState);

      if (introActive && introT < 2.25) {
        const introAlpha = 1 - smooth(seg(introT, 1.5, 2.25));
        gl.useProgram(compProg);
        gl.bindVertexArray(quadVAO);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, introTex);
        gl.uniform1i(compU.uTex, 0);
        gl.uniform2f(compU.uRes, W, H);
        gl.uniform1f(compU.uYOffset, heroYOffset);
        gl.uniform1f(compU.uAlpha, introAlpha);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }

    if (heroShiftDev > 0) {
      gl.scissor(0, 0, canvas.width, heroShiftDev);
      renderFinale(finaleYOffset, time, q);
    }

    gl.disable(gl.SCISSOR_TEST);
  };

  // DOM text helpers
  const heroAddBtn = document.getElementById("hero-add-btn");
  const SLIDE_PRICES = [32, 28, 26, 30, 34, 29];

  const applySlideText = (idx) => {
    displayedSlideIdx = idx;
    const s = SLIDES[idx];
    heroLabelEl.textContent = `${s.num} - ${s.label}`;
    hlEls[0].textContent = s.lines[0];
    hlEls[1].textContent = s.lines[1];
    hlEls[2].textContent = s.lines[2];
    heroSubEl.textContent = s.copy;
    compValueEl.textContent = s.composition;
    slideNumEl.textContent = s.num;
    if (heroAddBtn) heroAddBtn.textContent = `ADD TO BAG — $${SLIDE_PRICES[idx]}`;
  };
  const setLineOffsets = (p0, p1, p2) => {
    hlEls[0].style.transform = `translate3d(0, ${p0}%, 0)`;
    hlEls[1].style.transform = `translate3d(0, ${p1}%, 0)`;
    hlEls[2].style.transform = `translate3d(0, ${p2}%, 0)`;
  };
  const setCopyOpacity = (mainAlpha, compAlpha) => {
    heroLabelEl.style.opacity = mainAlpha;
    heroSubEl.style.opacity = mainAlpha;
    heroCtaEl.style.opacity = mainAlpha;
    if (heroAddBtn) heroAddBtn.style.opacity = mainAlpha;
    heroCompEl.style.opacity = compAlpha;
  };

  const yarnSectionEl = document.getElementById("our-yarn");
  const studioSectionEl = document.getElementById("make-a-bunch");
  const footerEl = document.getElementById("site-footer");

  const maxScrollY = () => Math.max(0, mainEl.offsetHeight - H);
  const fullMaxScrollY = () => Math.max(0, document.documentElement.scrollHeight - H);
  const computeQ = () => {
    const heroScroll = clamp(smoothScroll, 0, maxScrollY());
    return clamp((heroScroll - 0.58 * H) / (2900 + 0.42 * H - 60), -0.06, 1);
  };

  const updateSize = (redraw = true) => {
    const rect = stageEl.getBoundingClientRect();
    W = Math.max(0, rect.width);
    H = Math.max(0, rect.height);
    if (W < 1 || H < 1) return;

    portrait = W / H < 0.9;
    u = portrait ? Math.min(W / 390, H / 844) : Math.min(W / 1440, H / 900);
    stageEl.classList.toggle("is-portrait", portrait);
    document.body.classList.toggle("is-portrait", portrait);
    document.documentElement.style.setProperty("--u", `${u}px`);

    dpr = Math.min(window.devicePixelRatio || 1, 1.5) * quality;
    const cw = Math.max(1, Math.round(W * dpr));
    const ch = Math.max(1, Math.round(H * dpr));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
      resizeIntroFBO(cw, ch);
      if (ready && redraw) {
        const now = performance.now() * 0.001;
        const it = introActive ? Math.max(0, now - introStart) : 99;
        if (introActive && it < 2.25) renderIntroToFBO(it);
        renderScene(now, it, introActive ? { active: true, t: it } : null, computeQ());
      } else {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, cw, ch);
        gl.disable(gl.SCISSOR_TEST);
        gl.clearColor(CREAM_RGB[0], CREAM_RGB[1], CREAM_RGB[2], 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
    }
    if (window.__lwResizeExtras) window.__lwResizeExtras();
  };

  const ro = new ResizeObserver(() => updateSize(true));
  ro.observe(stageEl);
  updateSize(false);

  reducedMotionQuery.addEventListener?.("change", (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) {
      introActive = false;
      introLogoEl.style.opacity = "0";
      introLogoEl.style.visibility = "hidden";
      heroLayerEl.style.opacity = "1";
      navEl.style.opacity = "1";
      setLineOffsets(0, 0, 0);
      setCopyOpacity(1, 1);
      if (transition) {
        currentIdx = transition.toIdx;
        applySlideText(currentIdx);
        transition = null;
      }
    }
  });

  const startGlide = (targetY, durSec) => {
    glideAnim = {
      startY: window.scrollY,
      targetY: clamp(targetY, 0, fullMaxScrollY()),
      startTime: performance.now() * 0.001,
      dur: durSec,
    };
  };

  const requestSlide = (dir) => {
    if (!ready || introActive) return;
    if (reducedMotion) {
      currentIdx = (currentIdx + dir + SLIDES.length) % SLIDES.length;
      applySlideText(currentIdx);
      heroLayerEl.style.color = rgbCss(SLIDES[currentIdx].text);
      lastSettleTime = performance.now() * 0.001;
      return;
    }
    if (transition) {
      pendingDir = dir;
      return;
    }
    const toIdx = (currentIdx + dir + SLIDES.length) % SLIDES.length;
    transition = {
      fromIdx: currentIdx,
      toIdx,
      dir,
      startTime: performance.now() * 0.001,
      t: 0,
      swapped: false,
      breeze: makeBreezeList(
        Math.floor(performance.now()) & 0xffffff,
        SLIDES[currentIdx].cells,
        SLIDES[toIdx].cells
      ),
    };
  };

  const jumpToSlide = (targetIdx) => {
    if (!ready || introActive) return;
    if (reducedMotion) {
      currentIdx = clamp(targetIdx, 0, SLIDES.length - 1);
      applySlideText(currentIdx);
      heroLayerEl.style.color = rgbCss(SLIDES[currentIdx].text);
      lastSettleTime = performance.now() * 0.001;
      return;
    }
    const toIdx = ((targetIdx % SLIDES.length) + SLIDES.length) % SLIDES.length;
    if (toIdx === currentIdx && !transition) return;
    const fromIdx = transition ? transition.toIdx : currentIdx;
    if (toIdx === fromIdx && transition) return;
    pendingDir = 0;
    transition = {
      fromIdx,
      toIdx,
      dir: toIdx >= fromIdx ? 1 : -1,
      startTime: performance.now() * 0.001,
      t: 0,
      swapped: false,
      breeze: makeBreezeList(
        Math.floor(performance.now()) & 0xffffff,
        SLIDES[fromIdx].cells,
        SLIDES[toIdx].cells
      ),
    };
  };

  btnPrev.addEventListener("click", () => requestSlide(-1));
  btnNext.addEventListener("click", () => requestSlide(1));

  const resolveGlideTarget = (mode) => {
    if (mode === "top") return 0;
    if (mode === "end") return maxScrollY();
    if (mode === "yarn") return yarnSectionEl.offsetTop;
    if (mode === "studio") return studioSectionEl.offsetTop;
    return 0;
  };

  document.querySelectorAll("[data-glide]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const mode = el.getAttribute("data-glide");
      const target = resolveGlideTarget(mode);
      const dist = Math.abs(target - window.scrollY);
      if (reducedMotion) {
        glideAnim = null;
        window.scrollTo({ top: target, behavior: "instant" });
        smoothScroll = target;
        scrollVel = 0;
      } else if (mode === "end") {
        startGlide(target, 6.5);
      } else if (mode === "top") {
        startGlide(target, dist > H * 2 ? 1.8 : 1.6);
      } else {
        startGlide(target, clamp(dist / 2200, 1.0, 2.0));
      }
    });
  });

  window.addEventListener("keydown", (e) => {
    if (document.getElementById("bag-drawer").classList.contains("is-open")) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (smoothScroll >= H * 0.5) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); requestSlide(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); requestSlide(1); }
  });

  window.addEventListener("wheel", () => { glideAnim = null; }, { passive: true });
  window.addEventListener("touchstart", () => { glideAnim = null; }, { passive: true });

  stageEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a")) return;
    if (smoothScroll >= H * 0.5) return;
    dragging = true;
    dragPointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
  });

  const endDrag = (e) => {
    if (!dragging || (dragPointerId !== null && e.pointerId !== dragPointerId)) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    dragging = false;
    dragPointerId = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      requestSlide(dx < 0 ? 1 : -1);
    }
  };
  stageEl.addEventListener("pointerup", endDrag);
  stageEl.addEventListener("pointercancel", () => { dragging = false; dragPointerId = null; });

  // Animation loop
  let prevFrameMs = performance.now();
  const stepFrame = (nowMs) => {
    requestAnimationFrame(stepFrame);
    const rawDtMs = Math.max(0, nowMs - prevFrameMs);
    prevFrameMs = nowMs;
    const dt = Math.min(rawDtMs * 0.001, 0.05);
    const time = nowMs * 0.001;
    if (!ready || W < 1 || H < 1) return;

    const heroMax = maxScrollY();
    const docMax = fullMaxScrollY();

    if (!introActive && !transition && smoothScroll <= heroMax && quality > 0.75) {
      frameTimes[frameIdx] = rawDtMs;
      frameIdx = (frameIdx + 1) % 90;
      if (frameCount < 90) frameCount++;
      if (frameCount === 90) {
        let slow = 0;
        for (let i = 0; i < 90; i++) if (frameTimes[i] > 22) slow++;
        if (slow > 18) {
          quality = Math.max(0.75, quality * 0.85);
          frameCount = 0;
          updateSize(false);
        }
      }
    }

    if (glideAnim) {
      const p = seg(time, glideAnim.startTime, glideAnim.startTime + glideAnim.dur);
      window.scrollTo({ top: lerp(glideAnim.startY, glideAnim.targetY, smooth(p)), behavior: "instant" });
      if (p >= 1) glideAnim = null;
    }

    const rawScroll = clamp(window.scrollY, 0, docMax);
    if (reducedMotion) {
      smoothScroll = rawScroll;
      scrollVel = 0;
    } else {
      const subStep = 0.004;
      let rem = dt;
      const k = 7.5;
      while (rem > 0) {
        const h = Math.min(rem, subStep);
        const accel = k * k * (rawScroll - smoothScroll) - 2 * k * scrollVel;
        scrollVel += accel * h;
        smoothScroll += scrollVel * h;
        rem -= h;
      }
    }
    smoothScroll = clamp(smoothScroll, 0, docMax);
    const heroScroll = clamp(smoothScroll, 0, heroMax);
    const q = clamp((heroScroll - 0.58 * H) / (2900 + 0.42 * H - 60), -0.06, 1);

    let introT = 99;
    let introState = null;
    if (introActive) {
      introT = Math.max(0, time - introStart);
      introState = { active: true, t: introT };
      introLogoEl.style.opacity = String(1 - smooth(seg(introT, 0.55, 0.95)));
      if (introT >= 1.0) introLogoEl.style.visibility = "hidden";

      const layerFade = smooth(seg(introT, 1.4, 1.75));
      heroLayerEl.style.opacity = String(layerFade);
      navEl.style.opacity = String(layerFade);

      setLineOffsets(
        (1 - out5(seg(introT, 1.45, 2.1))) * 136,
        (1 - out5(seg(introT, 1.57, 2.22))) * 136,
        (1 - out5(seg(introT, 1.69, 2.34))) * 136
      );
      setCopyOpacity(smooth(seg(introT, 1.9, 2.4)), smooth(seg(introT, 2.2, 2.7)));

      if (introT < 2.25) renderIntroToFBO(introT);
      if (introT >= 2.7) {
        introActive = false;
        introLogoEl.style.visibility = "hidden";
        heroLayerEl.style.opacity = "1";
        navEl.style.opacity = "1";
        setLineOffsets(0, 0, 0);
        setCopyOpacity(1, 1);
        lastSettleTime = time;
      }
    }

    if (transition) {
      const tt = Math.max(0, time - transition.startTime);
      transition.t = tt;

      if (tt >= 0.5 && !transition.swapped) {
        transition.swapped = true;
        applySlideText(transition.toIdx);
      }
      if (tt < 0.5) {
        setLineOffsets(
          -in2(seg(tt, 0.0, 0.2)) * 134,
          -in2(seg(tt, 0.04, 0.24)) * 134,
          -in2(seg(tt, 0.08, 0.28)) * 134
        );
        const fOut = 1 - smooth(seg(tt, 0, 0.2));
        setCopyOpacity(fOut, fOut);
      } else {
        setLineOffsets(
          (1 - out5(seg(tt, 0.66, 1.36))) * 136,
          (1 - out5(seg(tt, 0.74, 1.44))) * 136,
          (1 - out5(seg(tt, 0.82, 1.52))) * 136
        );
        setCopyOpacity(smooth(seg(tt, 0.85, 1.35)), smooth(seg(tt, 1.0, 1.5)));
      }
      if (tt >= 1.7) {
        currentIdx = transition.toIdx;
        if (displayedSlideIdx !== currentIdx) applySlideText(currentIdx);
        transition = null;
        setLineOffsets(0, 0, 0);
        setCopyOpacity(1, 1);
        lastSettleTime = time;
        if (pendingDir !== 0) {
          const pd = pendingDir;
          pendingDir = 0;
          requestSlide(pd);
        }
      }
    } else if (!introActive && !reducedMotion && !dragging) {
      if (smoothScroll < H * 0.3 && time - lastSettleTime >= 1.0) {
        requestSlide(1);
      }
    }

    const heroRgb = transition
      ? mixRgb(SLIDES[transition.fromIdx].text, SLIDES[transition.toIdx].text, smooth(seg(transition.t, 0.22, 0.5)))
      : SLIDES[currentIdx].text;
    heroLayerEl.style.color = rgbCss(heroRgb);

    // Nav colour smoothly follows Hero -> dark cream sections -> light over dark footer
    let navCol = mixRgb(heroRgb, DARK_RGB, smooth(seg(smoothScroll, H * 0.55, H * 0.92)));
    const footerTop = footerEl.offsetTop;
    if (smoothScroll > footerTop - 120) {
      navCol = mixRgb(navCol, LIGHT_RGB, smooth(seg(smoothScroll, footerTop - 90, footerTop - 20)));
    }
    navEl.style.color = rgbCss(navCol);

    // Render existing Hero + Finale stage only while visible
    if (smoothScroll < mainEl.offsetHeight + 40) {
      const savedScroll = smoothScroll;
      smoothScroll = heroScroll;
      renderScene(time, introT, introState, q);
      smoothScroll = savedScroll;
    }

    // Update Our Yarn horizontal showcase + Make a Bunch WebGL2 studio
    if (window.__lwStepExtras) window.__lwStepExtras(time, dt, smoothScroll);
  };

  const prewarmAll = () => {
    if (W < 1 || H < 1) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.SCISSOR_TEST);
    for (let i = 0; i < SLIDES.length; i++) {
      currentIdx = i;
      renderHero(0, 0, null, null);
    }
    renderHero(0, 0.65, {
      fromIdx: 2, toIdx: 3, dir: 1, t: 0.7,
      breeze: makeBreezeList(42, SLIDES[2].cells, SLIDES[3].cells),
    }, null);
    renderFinale(0, 0, 0.7);
    renderIntroToFBO(0.6);
    currentIdx = 0;
    gl.clearColor(CREAM_RGB[0], CREAM_RGB[1], CREAM_RGB[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };

  const loadFonts = () => {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const jobs = [
      document.fonts.load('300 italic 48px "Newsreader"'),
      document.fonts.load('400 48px "Newsreader"'),
      document.fonts.load('500 48px "Newsreader"'),
      document.fonts.load('600 italic 48px "Newsreader"'),
      document.fonts.load('500 18px "Instrument Sans"'),
    ];
    return Promise.race([Promise.allSettled(jobs), new Promise((r) => setTimeout(r, 3500))]);
  };

  const waitForSize = () =>
    new Promise((resolve) => {
      if (W >= 1 && H >= 1) return resolve();
      const check = () => {
        updateSize(false);
        if (W >= 1 && H >= 1) resolve();
        else requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
    });

  // ============================================================
  // NEW MODULES: Shopping Bag, Our Yarn Horizontal Canvas,
  // Make a Bunch WebGL2 Customizer, Footer Interactions
  // ============================================================
  const BAG_KEY = "loopwell_bag_v1";
  let bag = [];
  let orderConfirm = null;
  let toastTimer = null;

  try {
    const raw = localStorage.getItem(BAG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) bag = parsed;
    }
  } catch {}

  const saveBag = () => {
    try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch {}
  };

  const navBagBtn = document.getElementById("nav-bag-btn");
  const navBagCount = document.getElementById("nav-bag-count");
  const bagBackdrop = document.getElementById("bag-backdrop");
  const bagDrawer = document.getElementById("bag-drawer");
  const bagCloseBtn = document.getElementById("bag-close-btn");
  const bagHeadCount = document.getElementById("bag-head-count");
  const bagBody = document.getElementById("bag-body");
  const bagFoot = document.getElementById("bag-foot");
  const toastEl = document.getElementById("lw-toast");

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  };

  const escapeHtml = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const totalBagQty = () => bag.reduce((sum, item) => sum + item.qty, 0);
  const totalBagPrice = () => bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  const renderBagUI = () => {
    const qty = totalBagQty();
    navBagCount.textContent = qty > 0 ? String(qty) : "";
    navBagCount.classList.toggle("has-items", qty > 0);
    bagHeadCount.textContent = qty === 1 ? "1 item" : `${qty} items`;

    if (orderConfirm) {
      bagBody.innerHTML = `
        <div class="bag-confirm">
          <span class="bag-confirm-ref">Order ${escapeHtml(orderConfirm.ref)}</span>
          <h3 class="bag-confirm-title">Tied with care.</h3>
          <p class="bag-confirm-copy">
            Your ${orderConfirm.count === 1 ? "bouquet is" : `${orderConfirm.count} bouquets are`} noted for our next small batch. Every bunch wraps plastic-free in cotton ribbon.
          </p>
          <button type="button" class="btn-solid" id="bag-continue-btn">Continue Browsing</button>
        </div>`;
      bagFoot.innerHTML = "";
      document.getElementById("bag-continue-btn").addEventListener("click", () => {
        orderConfirm = null;
        closeBag();
      });
      return;
    }

    if (bag.length === 0) {
      bagBody.innerHTML = `
        <div class="bag-empty">
          <p class="bag-empty-text">Your bag is empty.</p>
          <button type="button" class="btn-quiet" id="bag-empty-studio">Make a bunch</button>
        </div>`;
      bagFoot.innerHTML = "";
      document.getElementById("bag-empty-studio").addEventListener("click", () => {
        closeBag();
        startGlide(studioSectionEl.offsetTop, 1.3);
      });
      return;
    }

    bagBody.innerHTML = bag.map((item, idx) => `
      <div class="bag-item">
        <div class="bag-thumb">
          <img src="${escapeHtml(ASSET_URLS[item.imageKey] || ASSET_URLS.rose)}" alt="${escapeHtml(item.title)}" referrerpolicy="no-referrer" />
        </div>
        <div class="bag-item-info">
          <div class="bag-item-top">
            <span class="bag-item-name">${escapeHtml(item.title)}</span>
            <span class="bag-item-price">$${item.price * item.qty}</span>
          </div>
          <div class="bag-item-meta">${escapeHtml(item.meta)}</div>
          ${item.note ? `<div class="bag-item-note">“${escapeHtml(item.note)}”</div>` : ""}
          <div class="bag-item-actions">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-bag-dec="${idx}" aria-label="Decrease quantity">−</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-bag-inc="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn-quiet" data-bag-rem="${idx}">Remove</button>
          </div>
        </div>
      </div>`).join("");

    const subtotal = totalBagPrice();
    bagFoot.innerHTML = `
      <div class="bag-summary-row">
        <span>Cotton wrap & ribbon</span>
        <span>Complimentary</span>
      </div>
      <div class="bag-summary-row total">
        <span>Subtotal</span>
        <span>$${subtotal}</span>
      </div>
      <button type="button" class="btn-solid bag-checkout-btn" id="bag-checkout-btn">Place Order — $${subtotal}</button>`;

    bagBody.querySelectorAll("[data-bag-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-bag-dec"));
        if (!bag[i]) return;
        bag[i].qty -= 1;
        if (bag[i].qty <= 0) bag.splice(i, 1);
        saveBag();
        renderBagUI();
      })
    );
    bagBody.querySelectorAll("[data-bag-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-bag-inc"));
        if (!bag[i]) return;
        bag[i].qty += 1;
        saveBag();
        renderBagUI();
      })
    );
    bagBody.querySelectorAll("[data-bag-rem]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-bag-rem"));
        bag.splice(i, 1);
        saveBag();
        renderBagUI();
      })
    );
    document.getElementById("bag-checkout-btn").addEventListener("click", () => {
      const count = totalBagQty();
      const ref = `LW-${Math.floor(1000 + Math.random() * 9000)}`;
      bag = [];
      saveBag();
      orderConfirm = { ref, count };
      renderBagUI();
    });
  };

  const openBag = () => {
    orderConfirm = null;
    renderBagUI();
    bagBackdrop.classList.add("is-open");
    bagDrawer.classList.add("is-open");
    bagBackdrop.setAttribute("aria-hidden", "false");
    bagDrawer.setAttribute("aria-hidden", "false");
    bagCloseBtn.focus();
  };
  const closeBag = () => {
    bagBackdrop.classList.remove("is-open");
    bagDrawer.classList.remove("is-open");
    bagBackdrop.setAttribute("aria-hidden", "true");
    bagDrawer.setAttribute("aria-hidden", "true");
  };

  const addToBag = (entry, openDrawerAfter = false) => {
    orderConfirm = null;
    const existing = bag.find(
      (b) => b.signature === entry.signature && (b.note || "") === (entry.note || "")
    );
    if (existing) existing.qty += 1;
    else bag.push({ ...entry, qty: 1 });
    saveBag();
    renderBagUI();
    if (openDrawerAfter) openBag();
    else showToast(`Added ${entry.title} to bag`);
  };

  navBagBtn.addEventListener("click", openBag);
  bagCloseBtn.addEventListener("click", closeBag);
  bagBackdrop.addEventListener("click", closeBag);
  document.getElementById("footer-open-bag").addEventListener("click", openBag);

  // ---- Mobile Navigation Drawer ----
  const navMenuBtn = document.getElementById("nav-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileNavBackdrop = document.getElementById("mobile-nav-backdrop");
  const mobileNavClose = document.getElementById("mobile-nav-close");
  const mobileNavBag = document.getElementById("mobile-nav-bag");

  const closeMobileNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.remove("is-open");
    mobileNavBackdrop?.classList.remove("is-open");
    mobileNav.setAttribute("aria-hidden", "true");
    mobileNavBackdrop?.setAttribute("aria-hidden", "true");
    navMenuBtn?.setAttribute("aria-expanded", "false");
  };
  const openMobileNav = () => {
    if (!mobileNav) return;
    mobileNav.classList.add("is-open");
    mobileNavBackdrop?.classList.add("is-open");
    mobileNav.setAttribute("aria-hidden", "false");
    mobileNavBackdrop?.setAttribute("aria-hidden", "false");
    navMenuBtn?.setAttribute("aria-expanded", "true");
  };

  navMenuBtn?.addEventListener("click", openMobileNav);
  mobileNavClose?.addEventListener("click", closeMobileNav);
  mobileNavBackdrop?.addEventListener("click", closeMobileNav);
  mobileNav?.querySelectorAll("[data-glide]").forEach((el) => {
    el.addEventListener("click", closeMobileNav);
  });
  mobileNavBag?.addEventListener("click", () => {
    closeMobileNav();
    openBag();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (bagDrawer.classList.contains("is-open")) closeBag();
      if (mobileNav?.classList.contains("is-open")) closeMobileNav();
    }
  });

  if (heroAddBtn) {
    heroAddBtn.addEventListener("click", () => {
      const idx = displayedSlideIdx;
      const s = SLIDES[idx];
      addToBag({
        signature: `hero-${s.key}`,
        title: `Crochet ${s.word}`,
        price: SLIDE_PRICES[idx],
        imageKey: s.key,
        meta: `${s.composition} · ${s.ribbonHex.toUpperCase()} ribbon`,
        note: "",
      }, false);
    });
  }

  // ---- Footer jump links & newsletter ----
  document.querySelectorAll("[data-jump-slide]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-jump-slide"));
      startGlide(0, clamp(window.scrollY / 2200, 1.0, 2.0));
      jumpToSlide(idx);
    });
  });

  const newsForm = document.getElementById("footer-news-form");
  const newsInput = document.getElementById("footer-email");
  const newsMsg = document.getElementById("footer-news-msg");
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsInput.value.trim();
    if (!email || !email.includes("@")) {
      newsMsg.textContent = "Please enter a valid email address.";
      return;
    }
    newsInput.value = "";
    newsMsg.textContent = "You are on the list for seasonal dye lots.";
  });

  // ============================================================
  // OUR YARN — Sideways Track + Continuous 3-Ply Thread Canvas
  // ============================================================
  const YARN_DATA = [
    {
      idx: 0, num: "01", ghost: "Crimson", kicker: "01 - DYED CRIMSON",
      name: "Madder Rose", italic: "Cotton", color: "#a63c51", lot: "LOT 14 · MADDER",
      desc: "Deep, velvety rose spun tight enough to hold every curled petal without starch or wire.",
      weight: "4-Ply Sport (3.0 mm)", fibre: "100% Combed Cotton",
      twist: "4-Strand S-Twist", meterage: "165 m / 50 g", origin: "Small-batch dye vat",
    },
    {
      idx: 1, num: "02", ghost: "Blush", kicker: "02 - DYED BLUSH",
      name: "Peony Petal", italic: "Cotton", color: "#e5899e", lot: "LOT 08 · PEONY",
      desc: "Softly mercerised once so tulip cups catch afternoon light with a warm powdery glow.",
      weight: "4-Ply Sport (2.75 mm)", fibre: "100% Combed Cotton",
      twist: "4-Strand S-Twist", meterage: "170 m / 50 g", origin: "Botanical wash",
    },
    {
      idx: 2, num: "03", ghost: "Sage", kicker: "03 - UNDYED & SAGE",
      name: "Oat Cream", italic: "Cotton", color: "#aebb90", lot: "LOT 03 · MEADOW",
      desc: "Unbleached cream petals paired with soft meadow stems for calm, Sunday-morning texture.",
      weight: "4-Ply Sport (3.0 mm)", fibre: "Organic Unbleached Cotton",
      twist: "3-Strand Balanced", meterage: "160 m / 50 g", origin: "Single-mill lot",
    },
    {
      idx: 3, num: "04", ghost: "Lilac", kicker: "04 - DYED VIOLET",
      name: "Dusk Lavender", italic: "Cotton", color: "#7568a2", lot: "LOT 22 · VIOLET",
      desc: "Cool muted heather dyed twice for tall flower spikes that settle softly into any room.",
      weight: "Fine 3-Ply (2.5 mm)", fibre: "Long-Staple Cotton",
      twist: "High-Twist Z-Ply", meterage: "190 m / 50 g", origin: "Double-dipped vat",
    },
    {
      idx: 4, num: "05", ghost: "Ochre", kicker: "05 - DYED GOLDEN",
      name: "Sun Ochre", italic: "Cotton", color: "#dca032", lot: "LOT 17 · OCHRE",
      desc: "Warm golden ochre paired with roasted cocoa centres so each sunflower reads bright without glare.",
      weight: "4-Ply Sport (3.25 mm)", fibre: "100% Combed Cotton",
      twist: "4-Strand S-Twist", meterage: "155 m / 50 g", origin: "Mineral-soft dye",
    },
    {
      idx: 5, num: "06", ghost: "Periwinkle", kicker: "06 - DYED BLUE",
      name: "Shade Bluebell", italic: "Cotton", color: "#6a92e0", lot: "LOT 31 · WOODLAND",
      desc: "Airy woodland blue spun light so every drooping bell sways cleanly on its stem.",
      weight: "Fine 3-Ply (2.5 mm)", fibre: "Long-Staple Cotton",
      twist: "Soft-Drape S-Twist", meterage: "188 m / 50 g", origin: "Cold-rinse dye vat",
    },
  ];

  const yarnTrackEl = document.getElementById("yarn-track");
  const yarnCanvas = document.getElementById("yarn-canvas");
  const yarnCtx = yarnCanvas.getContext("2d");
  const yarnNumEl = document.getElementById("yarn-num");
  const yarnProgressFill = document.getElementById("yarn-progress-fill");
  const yarnPrevBtn = document.getElementById("yarn-prev");
  const yarnNextBtn = document.getElementById("yarn-next");
  const yarnRgbs = YARN_DATA.map((y) => hexToRgb(y.color));

  const buildYarnDOM = () => {
    const introHtml = `
      <div class="yarn-panel">
        <div class="yarn-intro-inner">
          <span class="yarn-kicker">OUR YARN</span>
          <h2 class="yarn-title"><span>SPUN FOR</span><em>slow hands.</em></h2>
          <p class="yarn-lead">
            Six small-batch cotton threads chosen for calm matte colour, clean stitch definition, and stems that keep their shape for years.
          </p>
          <span class="yarn-intro-hint">
            <span>Keep scrolling to unwind</span>
            <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M1 6h21" /><path d="m17 1 5 5-5 5" />
            </svg>
          </span>
        </div>
      </div>`;

    const chaptersHtml = YARN_DATA.map((y) => `
      <div class="yarn-panel" data-yarn-idx="${y.idx}">
        <span class="yarn-ghost" aria-hidden="true">${escapeHtml(y.ghost)}</span>
        <div class="yarn-chapter-grid">
          <div class="yarn-spool-wrap">
            <div class="yarn-swatch" style="--swatch-color:${y.color}; --knit-url:url('${ASSET_URLS.knit}');"></div>
            <div class="yarn-swatch-shadow" aria-hidden="true"></div>
            <span class="yarn-swatch-code">${escapeHtml(y.lot)}</span>
          </div>
          <div class="yarn-info">
            <span class="yarn-kicker">${escapeHtml(y.kicker)}</span>
            <h3 class="yarn-name">${escapeHtml(y.name)} <em>${escapeHtml(y.italic)}</em></h3>
            <p class="yarn-desc">${escapeHtml(y.desc)}</p>
            <div class="yarn-specs">
              <div class="yarn-spec-row"><span class="yarn-spec-label">Weight</span><span class="yarn-spec-val">${escapeHtml(y.weight)}</span></div>
              <div class="yarn-spec-row"><span class="yarn-spec-label">Fibre</span><span class="yarn-spec-val">${escapeHtml(y.fibre)}</span></div>
              <div class="yarn-spec-row"><span class="yarn-spec-label">Twist</span><span class="yarn-spec-val">${escapeHtml(y.twist)}</span></div>
              <div class="yarn-spec-row"><span class="yarn-spec-label">Meterage</span><span class="yarn-spec-val">${escapeHtml(y.meterage)}</span></div>
              <div class="yarn-spec-row"><span class="yarn-spec-label">Origin</span><span class="yarn-spec-val">${escapeHtml(y.origin)}</span></div>
            </div>
            <button type="button" class="yarn-action" data-use-flower="${y.idx}">
              <span>Use in a custom bunch</span>
              <svg width="18" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M1 6h21" /><path d="m17 1 5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>
      </div>`).join("");

    yarnTrackEl.innerHTML = introHtml + chaptersHtml;
  };
  buildYarnDOM();

  const getYarnScrollRange = () => Math.max(1, yarnSectionEl.offsetHeight - H);
  const goToYarnPanel = (panelIdx) => {
    const clamped = clamp(panelIdx, 0, YARN_DATA.length);
    const target = yarnSectionEl.offsetTop + (clamped / YARN_DATA.length) * getYarnScrollRange();
    if (reducedMotion) {
      glideAnim = null;
      window.scrollTo({ top: target, behavior: "instant" });
      smoothScroll = target;
      scrollVel = 0;
    } else {
      startGlide(target, 1.0);
    }
  };

  let lastYarnPanel = 0;
  yarnPrevBtn.addEventListener("click", () => goToYarnPanel(lastYarnPanel - 1));
  yarnNextBtn.addEventListener("click", () => goToYarnPanel(lastYarnPanel + 1));

  let yarnCW = 0, yarnCH = 0, yarnDPR = 1;
  const resizeYarnCanvas = () => {
    const stage = document.getElementById("yarn-stage");
    const r = stage.getBoundingClientRect();
    yarnDPR = Math.min(window.devicePixelRatio || 1, 1.5);
    yarnCW = Math.max(1, Math.round(r.width));
    yarnCH = Math.max(1, Math.round(r.height));
    if (yarnCanvas.width !== Math.round(yarnCW * yarnDPR) || yarnCanvas.height !== Math.round(yarnCH * yarnDPR)) {
      yarnCanvas.width = Math.round(yarnCW * yarnDPR);
      yarnCanvas.height = Math.round(yarnCH * yarnDPR);
    }
  };

  const renderYarnCanvas = (yarnP, time) => {
    if (!yarnCtx || yarnCW < 1 || yarnCH < 1) return;
    yarnCtx.setTransform(yarnDPR, 0, 0, yarnDPR, 0, 0);
    yarnCtx.clearRect(0, 0, yarnCW, yarnCH);

    // Sample interpolated dye colour along horizontal progress
    const segF = clamp(yarnP * YARN_DATA.length, 0, YARN_DATA.length);
    const cIdx0 = clamp(Math.floor(segF - 0.5), 0, YARN_DATA.length - 1);
    const cIdx1 = clamp(cIdx0 + 1, 0, YARN_DATA.length - 1);
    const cFrac = clamp(segF - 0.5 - cIdx0, 0, 1);
    const strandRgb = mixRgb(yarnRgbs[cIdx0], yarnRgbs[cIdx1], smooth(cFrac));
    const darkStrand = mixRgb(strandRgb, DARK_RGB, 0.28);
    const lightStrand = mixRgb(strandRgb, LIGHT_RGB, 0.42);

    const baseY = portrait ? yarnCH * 0.80 : yarnCH * 0.77;
    const amp = Math.min(34, yarnCH * 0.042);
    const steps = Math.max(70, Math.round(yarnCW / 12));
    const phase = yarnP * 18.0 + (reducedMotion ? 0 : time * 0.25);

    // Soft strand shadow on the cream ground
    yarnCtx.save();
    yarnCtx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * yarnCW;
      const t = i / steps;
      const y = baseY + 26 + Math.sin(t * 5.2 + phase * 0.35) * amp;
      if (i === 0) yarnCtx.moveTo(x, y);
      else yarnCtx.lineTo(x, y);
    }
    yarnCtx.strokeStyle = "rgba(74, 47, 58, 0.08)";
    yarnCtx.lineWidth = portrait ? 12 : 18;
    yarnCtx.lineCap = "round";
    yarnCtx.stroke();
    yarnCtx.restore();

    // Continuous 3-ply twisted cotton crochet strand
    const plies = [
      { off: 0, col: darkStrand, width: portrait ? 3.8 : 5.4, alpha: 0.42 },
      { off: (Math.PI * 2) / 3, col: strandRgb, width: portrait ? 4.4 : 6.2, alpha: 0.62 },
      { off: (Math.PI * 4) / 3, col: lightStrand, width: portrait ? 3.0 : 4.2, alpha: 0.56 },
    ];
    for (let p = 0; p < plies.length; p++) {
      const ply = plies[p];
      yarnCtx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = t * yarnCW;
        const wave = Math.sin(t * 5.2 + phase * 0.35) * amp;
        const twist = Math.sin(t * 36.0 + phase * 2.2 + ply.off) * (portrait ? 4.2 : 6.2);
        const y = baseY + wave + twist;
        if (i === 0) yarnCtx.moveTo(x, y);
        else yarnCtx.lineTo(x, y);
      }
      yarnCtx.strokeStyle = `rgba(${Math.round(ply.col[0] * 255)}, ${Math.round(ply.col[1] * 255)}, ${Math.round(ply.col[2] * 255)}, ${ply.alpha})`;
      yarnCtx.lineWidth = ply.width;
      yarnCtx.lineCap = "round";
      yarnCtx.lineJoin = "round";
      yarnCtx.stroke();
    }

    // Subtle cotton twist cross-ticks mimicking braided yarn texture
    const tickSpacing = portrait ? 16 : 22;
    yarnCtx.beginPath();
    for (let x = 0; x <= yarnCW; x += tickSpacing) {
      const t = x / yarnCW;
      const wave = Math.sin(t * 5.2 + phase * 0.35) * amp;
      const driftX = (phase * 14) % tickSpacing;
      const tx = x - driftX;
      const ty = baseY + wave;
      yarnCtx.moveTo(tx - 3, ty - 5);
      yarnCtx.lineTo(tx + 3, ty + 5);
    }
    yarnCtx.strokeStyle = `rgba(255, 243, 230, 0.28)`;
    yarnCtx.lineWidth = 1.2;
    yarnCtx.stroke();

    // Drifting real petals from decoded petals sheet
    const pImg = loadedImages.petals;
    if (pImg && pImg.complete && pImg.naturalWidth > 0) {
      const pw = pImg.naturalWidth / 4;
      const ph = pImg.naturalHeight / 3;
      const activeCells = SLIDES[cIdx0].cells;
      for (let i = 0; i < 4; i++) {
        const cell = activeCells[i % activeCells.length];
        const col = cell % 4;
        const row = Math.floor(cell / 4);
        const fx = ((i * 0.29 + 0.08 - yarnP * (0.65 + i * 0.14)) % 1.2 + 1.2) % 1.2 - 0.1;
        const fy = 0.18 + ((i * 0.23) % 0.65) + (reducedMotion ? 0 : Math.sin(time * 0.55 + i * 1.9) * 0.02);
        const sz = (portrait ? 34 : 50) + (i % 2) * 14;
        yarnCtx.save();
        yarnCtx.translate(fx * yarnCW, fy * yarnCH);
        yarnCtx.rotate(i * 1.3 + (reducedMotion ? 0 : Math.sin(time * 0.35 + i) * 0.22));
        yarnCtx.globalAlpha = 0.78;
        yarnCtx.drawImage(pImg, col * pw, row * ph, pw, ph, -sz / 2, -sz / 2, sz, sz);
        yarnCtx.restore();
      }
    }
  };

  // ============================================================
  // MAKE A BUNCH — Raw WebGL2 Interactive Custom Bouquet Studio
  // ============================================================
  const WRAP_OPTIONS = [
    { id: "cream", name: "Cream Felt", hex: "#f3e6cf", dark: false },
    { id: "blush", name: "Blush Felt", hex: "#f7d3d2", dark: false },
    { id: "sage", name: "Pale Sage", hex: "#dce3cf", dark: false },
    { id: "tan", name: "Warm Tan", hex: "#f0d9a0", dark: false },
    { id: "blue", name: "Pale Blue", hex: "#c5cfea", dark: false },
  ];
  const RIBBON_OPTIONS = [
    { id: "rose", name: "Rose Red", hex: "#c02a4e" },
    { id: "pink", name: "Peony Pink", hex: "#ec8fa4" },
    { id: "sage", name: "Sage", hex: "#aebb90" },
    { id: "violet", name: "Violet", hex: "#c4aef0" },
    { id: "gold", name: "Golden", hex: "#e3a433" },
    { id: "blue", name: "Bluebell", hex: "#6a92e0" },
  ];

  const studioState = {
    counts: [1, 1, 0, 1, 0, 0],
    wrapIdx: 0,
    ribbonIdx: 0,
    note: "",
    bgCur: hexToRgb("#f3e6cf"),
    ribbonAnimStart: -10,
    ribbonOldRgb: hexToRgb("#c02a4e"),
  };

  const studioTotalStems = () => studioState.counts.reduce((a, b) => a + b, 0);
  const studioTotalPrice = () => studioState.counts.reduce((sum, c, i) => sum + c * SLIDE_PRICES[i], 0);
  const studioSummaryText = () => {
    const parts = [];
    studioState.counts.forEach((c, i) => { if (c > 0) parts.push(`${c} ${SLIDES[i].word}`); });
    return parts.length ? parts.join(" · ") : "Choose at least one flower";
  };

  const studioCanvas = document.getElementById("studio-canvas");
  const sgl = studioCanvas.getContext("webgl2", {
    alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance",
  });

  let studioReady = false;
  let sW = 1, sH = 1, sDpr = 1;
  let sBgProg, sBgU, sShProg, sShU, sSpProg, sSpU, sRibProg, sRibU, sPetProg, sPetU;
  let sQuadVAO, sRibBackBuf, sRibFrontBuf, sPetVAO, sPetInstVBO;
  const sTextures = {};
  const sWordTex = {};
  const sRibData = new Float32Array(1200 * 6);
  const sPetData = new Float32Array(24 * 17);
  const sPetalSeeds = Array.from({ length: 6 }, (_, i) => {
    const rng = mulberry32(420 + i * 31);
    return {
      x: [0.14, 0.84, 0.22, 0.78, 0.12, 0.88][i],
      y: [0.20, 0.28, 0.72, 0.78, 0.50, 0.56][i],
      size: 48 + rng() * 20,
      px: rng() * 6.28, py: rng() * 6.28, pr: rng() * 6.28,
      rx: (rng() - 0.5) * 0.45, ry: (rng() - 0.5) * 0.45, rz: rng() * 6.28,
      bx: 0.16 + rng() * 0.12, by: (rng() - 0.5) * 0.12,
    };
  });

  const initStudioGL = () => {
    if (!sgl) return;
    sgl.enable(sgl.BLEND);
    sgl.blendFunc(sgl.ONE, sgl.ONE_MINUS_SRC_ALPHA);

    const cSh = (type, src) => {
      const sh = sgl.createShader(type);
      sgl.shaderSource(sh, src);
      sgl.compileShader(sh);
      return sh;
    };
    const mkP = (vs, fs) => {
      const p = sgl.createProgram();
      sgl.attachShader(p, cSh(sgl.VERTEX_SHADER, vs));
      sgl.attachShader(p, cSh(sgl.FRAGMENT_SHADER, fs));
      sgl.linkProgram(p);
      return p;
    };
    const gU = (p, names) => { const o = {}; for (const n of names) o[n] = sgl.getUniformLocation(p, n); return o; };

    sQuadVAO = sgl.createVertexArray();
    sgl.bindVertexArray(sQuadVAO);
    const qv = sgl.createBuffer();
    sgl.bindBuffer(sgl.ARRAY_BUFFER, qv);
    sgl.bufferData(sgl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), sgl.STATIC_DRAW);
    sgl.enableVertexAttribArray(0);
    sgl.vertexAttribPointer(0, 2, sgl.FLOAT, false, 0, 0);

    sBgProg = mkP(
      `#version 300 es
      layout(location=0) in vec2 aPos;
      out vec2 vUv;
      void main() { vUv = aPos; gl_Position = vec4(aPos.x * 2.0 - 1.0, -(aPos.y * 2.0 - 1.0), 0.0, 1.0); }`,
      `#version 300 es
      precision highp float;
      in vec2 vUv; out vec4 fragColor;
      uniform vec2 uRes; uniform vec3 uColor;
      float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
      void main() {
        float aspect = max(0.3, uRes.x / max(1.0, uRes.y));
        float dist = length((vUv - vec2(0.5, 0.42)) * vec2(aspect * 0.85, 1.08));
        float bright = (1.0 - smoothstep(0.0, 0.62, dist)) * 0.03;
        float darken = smoothstep(0.22, 1.08, dist) * 0.06;
        vec3 col = clamp(uColor * (1.0 + bright - darken) + (hash12(gl_FragCoord.xy) - 0.5) / 255.0, 0.0, 1.0);
        fragColor = vec4(col, 1.0);
      }`
    );
    sBgU = gU(sBgProg, ["uRes", "uColor"]);

    sShProg = mkP(
      `#version 300 es
      layout(location=0) in vec2 aPos; out vec2 vLocal;
      uniform vec2 uRes; uniform vec2 uCenter; uniform vec2 uRadii;
      void main() { vLocal = aPos * 2.0 - 1.0; vec2 px = uCenter + vLocal * uRadii; gl_Position = vec4(px.x/uRes.x*2.0-1.0, -(px.y/uRes.y*2.0-1.0), 0.0, 1.0); }`,
      `#version 300 es
      precision highp float; in vec2 vLocal; out vec4 fragColor;
      uniform vec3 uColor; uniform float uAlpha;
      void main() { float d = clamp(length(vLocal), 0.0, 1.0); float a = pow(max(1e-5, 1.0 - d), 1.7) * (1.0 - smoothstep(0.96, 1.0, d)) * uAlpha; fragColor = vec4(uColor * a, a); }`
    );
    sShU = gU(sShProg, ["uRes", "uCenter", "uRadii", "uColor", "uAlpha"]);

    sSpProg = mkP(
      `#version 300 es
      layout(location=0) in vec2 aPos; out vec2 vUv;
      uniform vec2 uRes; uniform vec2 uPivotPx; uniform vec2 uSize; uniform vec2 uPivotUv; uniform float uRot;
      void main() {
        vUv = aPos;
        vec2 l = (aPos - uPivotUv) * uSize;
        float c = cos(uRot), s = sin(uRot);
        vec2 px = uPivotPx + vec2(l.x * c - l.y * s, l.x * s + l.y * c);
        gl_Position = vec4(px.x/uRes.x*2.0-1.0, -(px.y/uRes.y*2.0-1.0), 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float; in vec2 vUv; out vec4 fragColor;
      uniform sampler2D uTex; uniform float uAlpha; uniform vec3 uTint; uniform float uUseTint;
      void main() {
        vec4 col = texture(uTex, vUv);
        if (uUseTint > 0.5) { float a = col.a * uAlpha; fragColor = vec4(uTint * a, a); }
        else fragColor = col * uAlpha;
      }`
    );
    sSpU = gU(sSpProg, ["uRes", "uPivotPx", "uSize", "uPivotUv", "uRot", "uTex", "uAlpha", "uTint", "uUseTint"]);

    const makeStudioRibBuf = () => {
      const vao = sgl.createVertexArray();
      sgl.bindVertexArray(vao);
      const vbo = sgl.createBuffer();
      sgl.bindBuffer(sgl.ARRAY_BUFFER, vbo);
      sgl.bufferData(sgl.ARRAY_BUFFER, sRibData.byteLength, sgl.DYNAMIC_DRAW);
      sgl.enableVertexAttribArray(0); sgl.vertexAttribPointer(0, 2, sgl.FLOAT, false, 24, 0);
      sgl.enableVertexAttribArray(1); sgl.vertexAttribPointer(1, 2, sgl.FLOAT, false, 24, 8);
      sgl.enableVertexAttribArray(2); sgl.vertexAttribPointer(2, 2, sgl.FLOAT, false, 24, 16);
      return { vao, vbo };
    };
    sRibBackBuf = makeStudioRibBuf();
    sRibFrontBuf = makeStudioRibBuf();

    sRibProg = mkP(
      `#version 300 es
      layout(location=0) in vec2 aPos; layout(location=1) in vec2 aUv; layout(location=2) in vec2 aSF;
      uniform vec2 uRes; out vec2 vUv; out vec2 vSF;
      void main() { vUv = aUv; vSF = aSF; gl_Position = vec4(aPos.x/uRes.x*2.0-1.0, -(aPos.y/uRes.y*2.0-1.0), 0.0, 1.0); }`,
      `#version 300 es
      precision highp float; in vec2 vUv; in vec2 vSF; out vec4 fragColor;
      uniform sampler2D uKnit; uniform vec3 uColor;
      void main() {
        vec3 k = texture(uKnit, vUv).rgb;
        float l = dot(k, vec3(0.299, 0.587, 0.114));
        float e = 1.0 - smoothstep(0.68, 1.0, abs(vUv.y - 0.5) * 2.0) * 0.25;
        float a = vSF.y; if (a < 0.002) discard;
        fragColor = vec4(uColor * (0.74 + l * 0.42) * e * vSF.x * a, a);
      }`
    );
    sRibU = gU(sRibProg, ["uRes", "uKnit", "uColor"]);

    // Instanced petal grid
    const pv = [], pi = [];
    for (let r = 0; r <= 6; r++) for (let c = 0; c <= 6; c++) pv.push(c / 6, r / 6);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
      const a = r * 7 + c; pi.push(a, a + 1, a + 7, a + 1, a + 8, a + 7);
    }
    sPetVAO = sgl.createVertexArray();
    sgl.bindVertexArray(sPetVAO);
    const pgv = sgl.createBuffer();
    sgl.bindBuffer(sgl.ARRAY_BUFFER, pgv);
    sgl.bufferData(sgl.ARRAY_BUFFER, new Float32Array(pv), sgl.STATIC_DRAW);
    sgl.enableVertexAttribArray(0); sgl.vertexAttribPointer(0, 2, sgl.FLOAT, false, 0, 0);
    const pib = sgl.createBuffer();
    sgl.bindBuffer(sgl.ELEMENT_ARRAY_BUFFER, pib);
    sgl.bufferData(sgl.ELEMENT_ARRAY_BUFFER, new Uint16Array(pi), sgl.STATIC_DRAW);
    sPetInstVBO = sgl.createBuffer();
    sgl.bindBuffer(sgl.ARRAY_BUFFER, sPetInstVBO);
    sgl.bufferData(sgl.ARRAY_BUFFER, sPetData.byteLength, sgl.DYNAMIC_DRAW);
    const sb = 17 * 4;
    sgl.enableVertexAttribArray(1); sgl.vertexAttribPointer(1, 4, sgl.FLOAT, false, sb, 0); sgl.vertexAttribDivisor(1, 1);
    sgl.enableVertexAttribArray(2); sgl.vertexAttribPointer(2, 3, sgl.FLOAT, false, sb, 16); sgl.vertexAttribDivisor(2, 1);
    sgl.enableVertexAttribArray(3); sgl.vertexAttribPointer(3, 4, sgl.FLOAT, false, sb, 28); sgl.vertexAttribDivisor(3, 1);
    sgl.enableVertexAttribArray(4); sgl.vertexAttribPointer(4, 4, sgl.FLOAT, false, sb, 44); sgl.vertexAttribDivisor(4, 1);
    sgl.enableVertexAttribArray(5); sgl.vertexAttribPointer(5, 2, sgl.FLOAT, false, sb, 60); sgl.vertexAttribDivisor(5, 1);

    sPetProg = mkP(
      `#version 300 es
      layout(location=0) in vec2 aGrid; layout(location=1) in vec4 aPS; layout(location=2) in vec3 aRot;
      layout(location=3) in vec4 aBend; layout(location=4) in vec4 aUV; layout(location=5) in vec2 aBB;
      uniform vec2 uRes; out vec2 vUv; out float vShade; out float vAlpha;
      vec3 rot3(vec3 p, vec3 r) {
        float cx=cos(r.x),sx=sin(r.x),cy=cos(r.y),sy=sin(r.y),cz=cos(r.z),sz=sin(r.z);
        p = vec3(p.x, p.y*cx+p.z*sx, -p.y*sx+p.z*cx);
        p = vec3(p.x*cy+p.z*sy, p.y, -p.x*sy+p.z*cy);
        return vec3(p.x*cz-p.y*sz, p.x*sz+p.y*cz, p.z);
      }
      void main() {
        float lx = aGrid.x - 0.5, ly = aGrid.y - 0.5;
        vec3 loc = vec3(lx*aPS.z, ly*aPS.w, (aBend.x*lx*lx+aBend.y*ly*ly)*aPS.z);
        vec3 p = rot3(loc, aRot);
        vec3 n = normalize(rot3(normalize(vec3(-2.0*aBend.x*lx,-2.0*aBend.y*ly,1.0)), aRot));
        if (n.z < 0.0) n = -n;
        vShade = 0.90 + 0.16 * clamp(dot(n, normalize(vec3(-0.52,-0.64,0.56))), 0.0, 1.0);
        vUv = vec2(mix(aUV.x, aUV.z, aGrid.x), mix(aUV.y, aUV.w, aGrid.y));
        vAlpha = aBend.w;
        vec2 px = aPS.xy + p.xy / max(0.4, 1.0 - p.z / 1800.0);
        gl_Position = vec4(px.x/uRes.x*2.0-1.0, -(px.y/uRes.y*2.0-1.0), 0.0, 1.0);
      }`,
      `#version 300 es
      precision highp float; in vec2 vUv; in float vShade; in float vAlpha; out vec4 fragColor;
      uniform sampler2D uTex;
      void main() { vec4 t = texture(uTex, vUv); float a = t.a * vAlpha; if (a < 0.002) discard; fragColor = vec4(t.rgb * vShade * vAlpha, a); }`
    );
    sPetU = gU(sPetProg, ["uRes", "uTex"]);

    // Upload already-decoded images into studio context (zero duplicate requests)
    for (const k of Object.keys(loadedImages)) {
      const img = loadedImages[k];
      if (!img || !img.complete || img.naturalWidth === 0) continue;
      const tex = sgl.createTexture();
      sgl.bindTexture(sgl.TEXTURE_2D, tex);
      sgl.pixelStorei(sgl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      sgl.pixelStorei(sgl.UNPACK_FLIP_Y_WEBGL, false);
      sgl.texImage2D(sgl.TEXTURE_2D, 0, sgl.RGBA, sgl.RGBA, sgl.UNSIGNED_BYTE, img);
      sgl.generateMipmap(sgl.TEXTURE_2D);
      sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_MIN_FILTER, sgl.LINEAR_MIPMAP_LINEAR);
      sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_MAG_FILTER, sgl.LINEAR);
      const wrap = k === "knit" ? sgl.REPEAT : sgl.CLAMP_TO_EDGE;
      sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_WRAP_S, wrap);
      sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_WRAP_T, wrap);
      sTextures[k] = tex;
    }

    // Upload "Bespoke" ghost word texture
    const wc = document.createElement("canvas");
    const wctx = wc.getContext("2d");
    const fs = 220;
    wctx.font = `italic 300 ${fs}px "Newsreader", Georgia, serif`;
    const rw = wctx.measureText("Bespoke").width;
    wc.width = Math.ceil(rw + fs * 0.45);
    wc.height = Math.ceil(fs * 1.45);
    wctx.font = `italic 300 ${fs}px "Newsreader", Georgia, serif`;
    wctx.fillStyle = "#ffffff";
    wctx.textAlign = "center";
    wctx.textBaseline = "middle";
    wctx.fillText("Bespoke", wc.width * 0.5, wc.height * 0.52);
    const wtex = sgl.createTexture();
    sgl.bindTexture(sgl.TEXTURE_2D, wtex);
    sgl.pixelStorei(sgl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    sgl.pixelStorei(sgl.UNPACK_FLIP_Y_WEBGL, false);
    sgl.texImage2D(sgl.TEXTURE_2D, 0, sgl.RGBA, sgl.RGBA, sgl.UNSIGNED_BYTE, wc);
    sgl.generateMipmap(sgl.TEXTURE_2D);
    sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_MIN_FILTER, sgl.LINEAR_MIPMAP_LINEAR);
    sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_MAG_FILTER, sgl.LINEAR);
    sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_WRAP_S, sgl.CLAMP_TO_EDGE);
    sgl.texParameteri(sgl.TEXTURE_2D, sgl.TEXTURE_WRAP_T, sgl.CLAMP_TO_EDGE);
    sWordTex.bespoke = { tex: wtex, w: wc.width, h: wc.height, rawW: rw };
    studioReady = true;
  };

  const resizeStudioCanvas = () => {
    const box = document.getElementById("studio-visual").getBoundingClientRect();
    sW = Math.max(1, box.width);
    sH = Math.max(1, box.height);
    sDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = Math.max(1, Math.round(sW * sDpr));
    const ch = Math.max(1, Math.round(sH * sDpr));
    if (studioCanvas.width !== cw || studioCanvas.height !== ch) {
      studioCanvas.width = cw;
      studioCanvas.height = ch;
    }
  };

  const triggerStudioRibbon = (delaySec = 0) => {
    if (reducedMotion) return;
    studioState.ribbonOldRgb = hexToRgb(RIBBON_OPTIONS[studioState.ribbonIdx].hex);
    studioState.ribbonAnimStart = performance.now() * 0.001 + delaySec;
  };

  const drawStudioSprite = (tex, px, py, w, h, pu, pv, rot, alpha, tint = null) => {
    if (!tex || alpha <= 0.002) return;
    sgl.useProgram(sSpProg);
    sgl.bindVertexArray(sQuadVAO);
    sgl.activeTexture(sgl.TEXTURE0);
    sgl.bindTexture(sgl.TEXTURE_2D, tex);
    sgl.uniform1i(sSpU.uTex, 0);
    sgl.uniform2f(sSpU.uRes, sW, sH);
    sgl.uniform2f(sSpU.uPivotPx, px, py);
    sgl.uniform2f(sSpU.uSize, w, h);
    sgl.uniform2f(sSpU.uPivotUv, pu, pv);
    sgl.uniform1f(sSpU.uRot, rot);
    sgl.uniform1f(sSpU.uAlpha, alpha);
    if (tint) { sgl.uniform1f(sSpU.uUseTint, 1); sgl.uniform3f(sSpU.uTint, tint[0], tint[1], tint[2]); }
    else { sgl.uniform1f(sSpU.uUseTint, 0); sgl.uniform3f(sSpU.uTint, 1, 1, 1); }
    sgl.drawArrays(sgl.TRIANGLE_STRIP, 0, 4);
  };

  const renderStudio = (time, dt) => {
    if (!studioReady || sW < 2 || sH < 2) return;
    const sr = studioCanvas.getBoundingClientRect();
    if (sr.bottom < -120 || sr.top > H + 120) return;

    const wrapTarget = hexToRgb(WRAP_OPTIONS[studioState.wrapIdx].hex);
    const blendRate = reducedMotion ? 1 : Math.min(1, dt * 6);
    studioState.bgCur = mixRgb(studioState.bgCur, wrapTarget, blendRate);

    sgl.bindFramebuffer(sgl.FRAMEBUFFER, null);
    sgl.viewport(0, 0, studioCanvas.width, studioCanvas.height);
    sgl.disable(sgl.SCISSOR_TEST);

    // Vignette bg
    sgl.useProgram(sBgProg);
    sgl.bindVertexArray(sQuadVAO);
    sgl.uniform2f(sBgU.uRes, sW, sH);
    sgl.uniform3f(sBgU.uColor, studioState.bgCur[0], studioState.bgCur[1], studioState.bgCur[2]);
    sgl.drawArrays(sgl.TRIANGLE_STRIP, 0, 4);

    const baseH = Math.min(sH * 0.72, sW * 0.9);
    const cx = sW * 0.5;
    const cy = sH * 0.52;
    const shadowY = cy + baseH * 0.45;
    const shCol = mixRgb(studioState.bgCur, [0.25, 0.12, 0.16], 0.75);

    // Soft shadow
    sgl.useProgram(sShProg);
    sgl.bindVertexArray(sQuadVAO);
    sgl.uniform2f(sShU.uRes, sW, sH);
    sgl.uniform2f(sShU.uCenter, cx, shadowY);
    sgl.uniform2f(sShU.uRadii, baseH * 0.44, baseH * 0.055);
    sgl.uniform3f(sShU.uColor, shCol[0], shCol[1], shCol[2]);
    sgl.uniform1f(sShU.uAlpha, 0.30);
    sgl.drawArrays(sgl.TRIANGLE_STRIP, 0, 4);

    // Giant pale italic word behind
    const wt = sWordTex.bespoke;
    if (wt) {
      const sc = Math.min((sW * 0.86) / wt.rawW, (baseH * 0.48) / 220);
      drawStudioSprite(wt.tex, cx, sH * 0.22, wt.w * sc, wt.h * sc, 0.5, 0.5, 0, 0.11, DARK_RGB);
    }

    // Collect selected flowers
    const selected = [];
    studioState.counts.forEach((cnt, idx) => {
      for (let k = 0; k < cnt; k++) selected.push(idx);
    });

    // Drifting 3D petals corresponding to selected flowers
    const petTex = sTextures.petals;
    if (petTex && selected.length > 0) {
      let pc = 0;
      for (let i = 0; i < 6; i++) {
        const seed = sPetalSeeds[i];
        const flowerIdx = selected[i % selected.length];
        const cell = SLIDES[flowerIdx].cells[i % SLIDES[flowerIdx].cells.length];
        const uv = petalUV(cell);
        const px = seed.x * sW + (reducedMotion ? 0 : Math.sin(time * 0.36 + seed.px) * 11);
        const py = seed.y * sH + (reducedMotion ? 0 : Math.sin(time * 0.3 + seed.py) * 9);
        const sz = seed.size * Math.min(1.15, Math.max(0.68, baseH / 480));
        const rd = reducedMotion ? 0 : Math.sin(time * 0.28 + seed.pr) * 0.14;
        const o = pc * 17;
        sPetData[o] = px; sPetData[o+1] = py; sPetData[o+2] = sz; sPetData[o+3] = sz;
        sPetData[o+4] = seed.rx + rd * 0.5; sPetData[o+5] = seed.ry + rd * 0.4; sPetData[o+6] = seed.rz + rd;
        sPetData[o+7] = seed.bx; sPetData[o+8] = seed.by; sPetData[o+9] = 0; sPetData[o+10] = 0.96;
        sPetData[o+11] = uv[0]; sPetData[o+12] = uv[1]; sPetData[o+13] = uv[2]; sPetData[o+14] = uv[3];
        sPetData[o+15] = 0; sPetData[o+16] = 1;
        pc++;
      }
      sgl.useProgram(sPetProg);
      sgl.bindVertexArray(sPetVAO);
      sgl.bindBuffer(sgl.ARRAY_BUFFER, sPetInstVBO);
      sgl.bufferSubData(sgl.ARRAY_BUFFER, 0, sPetData.subarray(0, pc * 17));
      sgl.activeTexture(sgl.TEXTURE0);
      sgl.bindTexture(sgl.TEXTURE_2D, petTex);
      sgl.uniform1i(sPetU.uTex, 0);
      sgl.uniform2f(sPetU.uRes, sW, sH);
      sgl.drawElementsInstanced(sgl.TRIANGLES, 6 * 6 * 6, sgl.UNSIGNED_SHORT, 0, pc);
    }

    // Optional knitted ribbon wrap animation around the custom bunch
    const rt = time - studioState.ribbonAnimStart;
    const ribActive = !reducedMotion && rt >= 0 && rt < 1.35 && sTextures.knit && selected.length > 0;
    const ribRgb = hexToRgb(RIBBON_OPTIONS[studioState.ribbonIdx].hex);
    const drawStudioRibbon = (frontPass) => {
      if (!ribActive) return;
      const pDraw = out3(seg(rt, 0, 0.35));
      const pWind = smooth(seg(rt, 0.2, 0.9));
      const pTail = smooth(seg(rt, 0.65, 1.35));
      const DEG = Math.PI / 180;
      const s0 = -80 * DEG;
      const sLead = s0 + 160 * DEG * pDraw + 420 * DEG * pWind;
      const sTail = s0 + (sLead - s0) * pTail;
      if (sLead - sTail < 0.02) return;
      const N = 120;
      const pts = [];
      const rx = baseH * 0.56;
      const ry = lerp(-18, 48, smooth(seg(rt, 0.2, 0.6)));
      const bowY = cy + baseH * 0.2;
      for (let i = 0; i < N; i++) {
        const f = i / (N - 1);
        const s = lerp(sTail, sLead, f);
        const climb = clamp((s - 80 * DEG) / (420 * DEG), 0, 1) * baseH * 0.38;
        pts.push({
          x: cx + Math.sin(s) * rx * (1 - 0.1 * f),
          y: bowY + Math.cos(s) * ry - climb + Math.sin(s * 3.5 - rt * 6) * 2.5,
          d: Math.cos(s), u: (s - s0) * 2.8,
          taper: smooth(clamp(Math.min(f, 1 - f) / 0.08, 0, 1)),
          fade: smooth(clamp(Math.min(f, 1 - f) / 0.04, 0, 1)),
        });
      }
      let vc = 0;
      const hw = Math.max(7, baseH * 0.022);
      const pushV = (x, y, u, v, sh, fa) => {
        if (vc >= 1200) return;
        const o = vc * 6;
        sRibData[o] = x; sRibData[o+1] = y; sRibData[o+2] = u; sRibData[o+3] = v; sRibData[o+4] = sh; sRibData[o+5] = fa;
        vc++;
      };
      for (let i = 0; i < N - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const isFront = (a.d + b.d) * 0.5 >= 0;
        if (isFront !== frontPass) continue;
        const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
        const nx = -dy / l, ny = dx / l;
        const wa = hw * (0.3 + 0.7 * a.taper), wb = hw * (0.3 + 0.7 * b.taper);
        const sh = 0.85 + 0.18 * (a.d * 0.5 + 0.5);
        pushV(a.x+nx*wa, a.y+ny*wa, a.u, 0, sh, a.fade);
        pushV(a.x-nx*wa, a.y-ny*wa, a.u, 1, sh, a.fade);
        pushV(b.x+nx*wb, b.y+ny*wb, b.u, 0, sh, b.fade);
        pushV(a.x-nx*wa, a.y-ny*wa, a.u, 1, sh, a.fade);
        pushV(b.x-nx*wb, b.y-ny*wb, b.u, 1, sh, b.fade);
        pushV(b.x+nx*wb, b.y+ny*wb, b.u, 0, sh, b.fade);
      }
      if (vc > 0) {
        const targetBuf = frontPass ? sRibFrontBuf : sRibBackBuf;
        sgl.useProgram(sRibProg);
        sgl.bindVertexArray(targetBuf.vao);
        sgl.bindBuffer(sgl.ARRAY_BUFFER, targetBuf.vbo);
        sgl.bufferSubData(sgl.ARRAY_BUFFER, 0, sRibData.subarray(0, vc * 6));
        sgl.activeTexture(sgl.TEXTURE0);
        sgl.bindTexture(sgl.TEXTURE_2D, sTextures.knit);
        sgl.uniform1i(sRibU.uKnit, 0);
        sgl.uniform2f(sRibU.uRes, sW, sH);
        sgl.uniform3f(sRibU.uColor, ribRgb[0], ribRgb[1], ribRgb[2]);
        sgl.drawArrays(sgl.TRIANGLES, 0, vc);
      }
    };

    drawStudioRibbon(false);

    // Fan selected bouquet cutouts smoothly around a shared bow pivot
    const n = selected.length;
    const sway = reducedMotion ? 0 : Math.sin(time * 0.72) * 0.009;
    for (let i = 0; i < n; i++) {
      const idx = selected[i];
      const slide = SLIDES[idx];
      const spreadT = n === 1 ? 0 : i / (n - 1) - 0.5;
      const fanAngle = n === 1 ? 0 : spreadT * Math.min(0.42, n * 0.082);
      const scaleMul = n === 1 ? 1.0 : lerp(0.84, 0.70, Math.min(1, (n - 2) / 4));
      const bH = baseH * scaleMul;
      const bW = bH * 0.8;
      const ox = spreadT * Math.min(baseH * 0.36, n * baseH * 0.072);
      const oy = Math.abs(spreadT) * baseH * 0.04;
      const [bx, by] = slide.bow;
      drawStudioSprite(
        sTextures[slide.key],
        cx + ox, cy + oy + (by - 0.5) * bH,
        bW, bH, bx, by, fanAngle + sway, 1.0, null
      );
    }

    drawStudioRibbon(true);
  };

  // Build Studio UI controls
  const studioFlowerList = document.getElementById("studio-flower-list");
  const studioWrapList = document.getElementById("studio-wrap-list");
  const studioRibbonList = document.getElementById("studio-ribbon-list");
  const studioStemCount = document.getElementById("studio-stem-count");
  const studioWrapName = document.getElementById("studio-wrap-name");
  const studioRibbonName = document.getElementById("studio-ribbon-name");
  const studioTotalEl = document.getElementById("studio-total-price");
  const studioCapDetail = document.getElementById("studio-cap-detail");
  const studioNoteEl = document.getElementById("studio-note");
  const studioAddBtn = document.getElementById("studio-add-btn");
  const studioResetBtn = document.getElementById("studio-reset-btn");

  const syncStudioUI = () => {
    const totalStems = studioTotalStems();
    const price = studioTotalPrice();
    studioStemCount.textContent = `${totalStems} / 6 chosen`;
    studioWrapName.textContent = WRAP_OPTIONS[studioState.wrapIdx].name;
    studioRibbonName.textContent = RIBBON_OPTIONS[studioState.ribbonIdx].name;
    studioTotalEl.textContent = `$${price}`;
    studioAddBtn.disabled = totalStems === 0;
    studioCapDetail.textContent = totalStems === 0
      ? "Choose flowers to tie"
      : `${totalStems} ${totalStems === 1 ? "bunch" : "bunches"} · ${WRAP_OPTIONS[studioState.wrapIdx].name}`;

    studioFlowerList.innerHTML = SLIDES.map((s, i) => `
      <div class="flower-row">
        <span class="flower-dot" style="background:${s.ribbonHex};"></span>
        <div class="flower-meta">
          <span class="flower-name">${escapeHtml(s.word)}</span>
          <span class="flower-note">${escapeHtml(s.composition)}</span>
        </div>
        <span class="flower-price">$${SLIDE_PRICES[i]}</span>
        <div class="qty-stepper">
          <button type="button" class="qty-btn" data-st-dec="${i}" ${studioState.counts[i] === 0 ? "disabled" : ""} aria-label="Remove ${escapeHtml(s.word)}">−</button>
          <span class="qty-val">${studioState.counts[i]}</span>
          <button type="button" class="qty-btn" data-st-inc="${i}" ${totalStems >= 6 ? "disabled" : ""} aria-label="Add ${escapeHtml(s.word)}">+</button>
        </div>
      </div>`).join("");

    studioFlowerList.querySelectorAll("[data-st-dec]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-st-dec"));
        if (studioState.counts[i] > 0) { studioState.counts[i]--; triggerStudioRibbon(); syncStudioUI(); }
      })
    );
    studioFlowerList.querySelectorAll("[data-st-inc]").forEach((b) =>
      b.addEventListener("click", () => {
        const i = Number(b.getAttribute("data-st-inc"));
        if (studioTotalStems() < 6) { studioState.counts[i]++; triggerStudioRibbon(); syncStudioUI(); }
      })
    );

    studioWrapList.innerHTML = WRAP_OPTIONS.map((w, i) => `
      <button type="button" class="swatch-opt ${i === studioState.wrapIdx ? "is-active" : ""}" data-wrap="${i}">
        <span class="swatch-circle" style="background:${w.hex};"></span>
        <span>${escapeHtml(w.name)}</span>
      </button>`).join("");
    studioWrapList.querySelectorAll("[data-wrap]").forEach((b) =>
      b.addEventListener("click", () => {
        studioState.wrapIdx = Number(b.getAttribute("data-wrap"));
        triggerStudioRibbon();
        syncStudioUI();
      })
    );

    studioRibbonList.innerHTML = RIBBON_OPTIONS.map((r, i) => `
      <button type="button" class="swatch-opt ${i === studioState.ribbonIdx ? "is-active" : ""}" data-rib="${i}">
        <span class="swatch-circle" style="background:${r.hex};"></span>
        <span>${escapeHtml(r.name)}</span>
      </button>`).join("");
    studioRibbonList.querySelectorAll("[data-rib]").forEach((b) =>
      b.addEventListener("click", () => {
        studioState.ribbonIdx = Number(b.getAttribute("data-rib"));
        triggerStudioRibbon();
        syncStudioUI();
      })
    );
  };

  studioNoteEl.addEventListener("input", () => { studioState.note = studioNoteEl.value.trim(); });
  studioResetBtn.addEventListener("click", () => {
    studioState.counts = [1, 1, 0, 1, 0, 0];
    studioState.wrapIdx = 0;
    studioState.ribbonIdx = 0;
    studioState.note = "";
    studioNoteEl.value = "";
    triggerStudioRibbon();
    syncStudioUI();
  });
  studioAddBtn.addEventListener("click", () => {
    const totalStems = studioTotalStems();
    if (totalStems === 0) return;
    const leadIdx = studioState.counts.findIndex((c) => c > 0);
    const wrapName = WRAP_OPTIONS[studioState.wrapIdx].name;
    const ribName = RIBBON_OPTIONS[studioState.ribbonIdx].name;
    const sig = `custom-${studioState.counts.join("-")}-${studioState.wrapIdx}-${studioState.ribbonIdx}`;
    addToBag({
      signature: sig,
      title: "Custom Bunch",
      price: studioTotalPrice(),
      imageKey: SLIDES[Math.max(0, leadIdx)].key,
      meta: `${studioSummaryText()} · ${wrapName} · ${ribName} ribbon`,
      note: studioState.note,
    }, true);
  });

  // "Use in a custom bunch" button inside Our Yarn panels
  yarnTrackEl.querySelectorAll("[data-use-flower]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-use-flower"));
      if (studioTotalStems() < 6) studioState.counts[idx] += 1;
      else {
        studioState.counts = [0, 0, 0, 0, 0, 0];
        studioState.counts[idx] = 1;
      }
      studioState.ribbonIdx = idx;
      syncStudioUI();
      triggerStudioRibbon(0.65);
      startGlide(studioSectionEl.offsetTop, 1.3);
    });
  });

  syncStudioUI();
  renderBagUI();

  window.__lwResizeExtras = () => {
    resizeYarnCanvas();
    resizeStudioCanvas();
  };

  window.__lwStepExtras = (time, dt, curScroll) => {
    // Horizontal Our Yarn track + braided yarn canvas
    const yTop = yarnSectionEl.offsetTop;
    const yRange = getYarnScrollRange();
    const yP = clamp((curScroll - yTop) / yRange, 0, 1);
    const maxShiftX = YARN_DATA.length * W;
    const shiftX = Math.round(yP * maxShiftX * 10) / 10;
    yarnTrackEl.style.transform = `translate3d(${-shiftX}px, 0, 0)`;
    yarnProgressFill.style.transform = `scaleX(${yP})`;
    const activePanel = Math.min(YARN_DATA.length, Math.round(yP * YARN_DATA.length));
    lastYarnPanel = activePanel;
    yarnNumEl.textContent = String(activePanel).padStart(2, "0");
    if (curScroll > yTop - H && curScroll < yTop + yarnSectionEl.offsetHeight + H * 0.5) {
      renderYarnCanvas(yP, time);
    }

    // Custom Make a Bunch WebGL2 studio
    renderStudio(time, dt);
  };

  const boot = async () => {
    const imagePromises = Object.entries(ASSET_URLS).map(([k, url]) => loadImage(k, url));
    await Promise.all([loadFonts(), Promise.allSettled(imagePromises), waitForSize()]);

    updateSize(false);
    buildWordTextures();
    applySlideText(0);
    prewarmAll();
    initStudioGL();
    resizeYarnCanvas();
    resizeStudioCanvas();

    ready = true;
    const now = performance.now() * 0.001;
    if (reducedMotion) {
      introActive = false;
      introLogoEl.style.opacity = "0";
      introLogoEl.style.visibility = "hidden";
      heroLayerEl.style.opacity = "1";
      navEl.style.opacity = "1";
      setLineOffsets(0, 0, 0);
      setCopyOpacity(1, 1);
    } else {
      introActive = true;
      introStart = now;
      renderIntroToFBO(0);
    }
    lastSettleTime = now;
    prevFrameMs = performance.now();
    requestAnimationFrame(stepFrame);
  };

  boot();
})();
