// @ts-nocheck
    /* ===== Animated lab scenes (camera demos). Do not edit unless you know what you are changing. ===== */
    /*
     * AI Labs visual engine
     * Renders the five applied-project scenes and the See / Decide / Act loop
     * as plain HTML, in either brand palette. No framework needed.
     *
     *   import { mountScene, mountPipeline, SCENES } from './ailabs-visuals.js';
     *   mountScene(document.querySelector('#demo'), 'track', 'india');
     *   mountPipeline(document.querySelector('#hero-loop'), 'global');
     *
     * Themes: 'india' (earthy tiranga) and 'global' (blue and purple).
     * Scenes: 'track', 'safety', 'crossing', 'relay', 'crowd'.
     * For frame-exact capture, set window.__AILABS_T (milliseconds) and the loops render that time.
     */

    const PALETTES = {
      india: {
        page: '#FAF8F3', ink: '#1E2A4F', body: '#4A4E60', muted: '#5E6070', line: '#E6E0D4', card: '#F3EEE4',
        accentText: '#9A4E1C', accent: '#C66A2B',
        sceneBg: '#161C30', scene2: '#232A44', scene3: '#2E3654',
        ok: '#A9BC8C', alert: '#F0904F', hud: '#E8B57A', light: '#EEEAE0', dim: '#AEB1BF',
        grad: 'linear-gradient(90deg,#C66A2B,#D9A15A,#A9BC8C,#4F6F3A)'
      },
      global: {
        page: '#F7F8FC', ink: '#141638', body: '#474B68', muted: '#5F6383', line: '#E2E4EF', card: '#EFF1F8',
        accentText: '#4B3FD6', accent: '#5B5BF0',
        sceneBg: '#11132B', scene2: '#1E2246', scene3: '#2A2F5A',
        ok: '#7FB2FF', alert: '#F27AC0', hud: '#B9A8FF', light: '#E6E8F5', dim: '#9EA3C6',
        grad: 'linear-gradient(90deg,#3B6BFF,#7B4DFF,#B04BE8)'
      }
    };

    const SCENES = [
      {
        id: 'axle', title: 'Train axle counting', short: 'Axle counting',
        text: 'A trackside camera watches the wheels of a passing train. A model on the edge device detects each wheel, tracks it across frames and counts every axle as it crosses a line in the image.',
        levels: ['AI Development', 'Applied AI']
      },
      {
        id: 'track', title: 'Track-fastener inspection', short: 'Track inspection',
        text: 'A camera scans the track as it passes. A model running on a single low-power edge device finds missing or loose fasteners and logs each fault, with no network connection needed.',
        levels: ['Applied AI', 'AI Development']
      },
      {
        id: 'safety', title: 'Safety-compliance monitoring', short: 'Safety compliance',
        text: 'Cameras at a workshop entrance check every person for a helmet and high-visibility vest, and flag anyone missing protective gear in real time.',
        levels: ['AI Operations', 'Applied AI']
      },
      {
        id: 'crossing', title: 'Level-crossing obstruction detection', short: 'Level crossing',
        text: 'A camera watches the crossing zone. When a vehicle or object stops on the tracks, the system raises an alert at once.',
        levels: ['Applied AI', 'AI Systems Integration']
      },
      {
        id: 'relay', title: 'Relay room panel monitoring', short: 'Relay room',
        text: 'A camera reads the indicator lamps and gauges across a control panel and reports any lamp fault or abnormal reading, without manual inspection rounds.',
        levels: ['AI Development', 'AI Systems Integration']
      },
      {
        id: 'crowd', title: 'Platform crowd analytics', short: 'Crowd analytics',
        text: 'Overhead cameras count and track people on a platform, measure density and warn staff when crowding builds up near the platform edge.',
        levels: ['AI Development']
      }
    ];

    const r2 = (v) => Math.round(v * 100) / 100;
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    function rgba(hex, a) {
      const n = parseInt(hex.slice(1), 16);
      return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
    }
    function R(x, y, w, h, extra) {
      return { style: 'position:absolute;left:' + r2(x) + '%;top:' + r2(y) + '%;width:' + r2(w) + '%;height:' + r2(h) + '%;box-sizing:border-box;' + (extra || ''), text: '' };
    }
    function L(x, y, text, bg, size) {
      return { style: 'position:absolute;left:' + r2(x) + '%;top:' + r2(y) + '%;background:' + bg + ';color:#10132A;font-family:Inter,system-ui,sans-serif;font-size:' + (size || 11) + 'px;line-height:1.45;font-weight:600;padding:1px 6px;border-radius:3px;white-space:nowrap', text: text };
    }
    const toHTML = (shapes) => shapes.map((s) => '<div style="' + s.style + '">' + esc(s.text || '') + '</div>').join('');

    /* ---------------- scenes ---------------- */

    function track(t, c, k) {
      const S = []; const gap = 12; const travel = t * 0.008; const off = travel % gap; const base = Math.floor(travel / gap);
      let fault = false;
      for (let i = 0; i < 40; i++) S.push(R((i * 7.3) % 100, (i * 13.7) % 100, 0.5, 0.9, 'background:#2A3048;border-radius:50%'));
      for (let q = -1; q < 10; q++) S.push(R(q * gap - off + 4, 14, 5, 72, 'background:#5C4A3A;border-radius:2px'));
      S.push(R(0, 26, 100, 4, 'background:#9AA3B5'));
      S.push(R(0, 67, 100, 4, 'background:#9AA3B5'));
      for (let q = -1; q < 10; q++) {
        const x = q * gap - off + 4; const idx = q + base;
        [25, 66].forEach((ry, j) => {
          const missing = j === 0 && ((idx % 5) + 5) % 5 === 2;
          if (!missing) S.push(R(x + 1.2, ry, 2.6, 6, 'background:#1E222C;border:1px solid #6B7389;border-radius:1px'));
          if (x > 20 && x < 76) {
            if (missing) {
              fault = true;
              S.push(R(x - 1, ry - 4, 7, 14, 'border:2px solid ' + c.alert + ';border-radius:3px;background:' + rgba(c.alert, 0.15)));
              S.push(L(x - 1, ry - 11, 'Missing fastener 0.94', c.alert, k));
            } else S.push(R(x - 0.2, ry - 2, 5.4, 10, 'border:1.5px solid ' + c.ok + ';border-radius:3px;opacity:0.9'));
          }
        });
      }
      S.push(R(20, 0, 56, 100, 'border-left:1px dashed ' + rgba(c.hud, 0.5) + ';border-right:1px dashed ' + rgba(c.hud, 0.5)));
      return { S, alert: fault, status: fault ? 'Fault found: missing fastener, logged' : 'Track clear', cam: 'CAM 01 · TRACK' };
    }

    function safety(t, c, k) {
      const S = [];
      S.push(R(0, 74, 100, 26, 'background:' + c.scene2));
      S.push(R(84, 8, 12, 66, 'border:3px solid ' + c.scene3 + ';border-bottom:none'));
      for (let i = 0; i < 10; i++) S.push(R(i * 10, 86, 5, 3, 'background:#C9A227;opacity:0.5'));
      const workers = [
        { y: 18, speed: 0.0062, seed: 0, helmet: true, vest: true },
        { y: 30, speed: 0.0048, seed: 55, helmet: false, vest: true },
        { y: 24, speed: 0.0055, seed: 98, helmet: true, vest: false }
      ];
      let alert = false;
      workers.forEach((w) => {
        const x = ((t * w.speed + w.seed) % 130) - 15;
        if (w.helmet) S.push(R(x + 1.4, w.y, 4.2, 4.5, 'background:#F2C94C;border-radius:50% 50% 15% 15%'));
        S.push(R(x + 1.9, w.y + 3, 3.2, 6.5, 'background:#C49A74;border-radius:50%'));
        S.push(R(x + 0.8, w.y + 10, 5.4, 22, 'background:#56607A;border-radius:6px'));
        if (w.vest) { S.push(R(x + 0.8, w.y + 12, 5.4, 12, 'background:#F28C28;border-radius:3px')); S.push(R(x + 0.8, w.y + 17, 5.4, 1.6, 'background:#E8EDF5')); }
        S.push(R(x + 1.4, w.y + 31, 1.8, 15, 'background:#3B4256;border-radius:2px'));
        S.push(R(x + 3.8, w.y + 31, 1.8, 15, 'background:#3B4256;border-radius:2px'));
        if (x > 4 && x < 82) {
          const bad = !w.helmet || !w.vest; const col = bad ? c.alert : c.ok; if (bad) alert = true;
          S.push(R(x - 0.6, w.y - 2, 8.2, 50, 'border:' + (bad ? 2 : 1.5) + 'px solid ' + col + ';border-radius:4px' + (bad ? ';background:' + rgba(c.alert, 0.12) : '')));
          S.push(L(x - 0.6, w.y - 9, !w.helmet ? 'No helmet 0.91' : (!w.vest ? 'No vest 0.88' : 'Helmet · Vest'), col, k));
        }
      });
      return { S, alert, status: alert ? 'Protective gear missing: alert sent' : 'All personnel compliant', cam: 'CAM 02 · WORKSHOP ENTRY' };
    }

    function crossing(t, c, k) {
      const S = [];
      S.push(R(40, 0, 20, 100, 'background:' + c.scene2));
      for (let i = 0; i < 7; i++) S.push(R(49.4, i * 15 + 2, 1.2, 7, 'background:#B9BFCF;opacity:0.6'));
      for (let i = 0; i < 26; i++) S.push(R(i * 4, 45, 1.4, 18, 'background:#4A3D33'));
      S.push(R(0, 47.5, 100, 2.6, 'background:#9AA3B5'));
      S.push(R(0, 58, 100, 2.6, 'background:#9AA3B5'));
      const p = t % 7000; let y;
      if (p < 1800) y = -22 + (p / 1800) * 66; else if (p < 4600) y = 44; else y = 44 + ((p - 4600) / 2400) * 80;
      const inZone = y > 26 && y < 64; const col = inZone ? c.alert : c.ok;
      S.push(R(37, 36, 26, 34, 'border:2px dashed ' + col + ';border-radius:4px;background:' + rgba(col, inZone ? 0.16 : 0.06)));
      S.push(L(63.5, 36, inZone ? 'Obstruction' : 'Crossing zone', col, k));
      S.push(R(44.5, y, 11, 20, 'background:#7C8AA8;border-radius:5px'));
      S.push(R(46, y + 2.5, 8, 5, 'background:#C8D3E8;border-radius:2px;opacity:0.8'));
      S.push(R(46, y + 12.5, 8, 4, 'background:#5A6784;border-radius:2px'));
      if (y > -18 && y < 96) { S.push(R(43.5, y - 2, 13, 24, 'border:1.5px solid ' + c.hud + ';border-radius:4px')); S.push(L(43.5, y - 9, 'Vehicle 0.97', c.hud, k)); }
      S.push(R(30, 30, 1.6, 12, 'background:#C9CED9')); S.push(R(30, 30, 9, 1.6, 'background:#C9CED9'));
      S.push(R(68.4, 66, 1.6, 12, 'background:#C9CED9')); S.push(R(61, 76.4, 9, 1.6, 'background:#C9CED9'));
      return { S, alert: inZone, status: inZone ? 'Vehicle stopped on tracks: alert raised' : 'Crossing clear', cam: 'CAM 03 · LEVEL CROSSING' };
    }

    function relay(t, c, k) {
      const S = [];
      S.push(R(5, 9, 62, 82, 'background:' + c.scene2 + ';border:1px solid ' + c.scene3 + ';border-radius:6px'));
      const pattern = ['g', 'g', 'a', 'g', 'o', 'g', 'o', 'g', 'g', 'g', 'F', 'a', 'g', 'o', 'g', 'a', 'g', 'g', 'a', 'g', 'g', 'o', 'g', 'g'];
      const colors = { g: '#6FCF97', a: '#F2C94C', o: '#3A4160' };
      const blink = Math.floor(t / 400) % 2 === 0; const scan = Math.floor(t / 160) % 24;
      pattern.forEach((st, i) => {
        const x = 10 + (i % 6) * 9.5, y = 17 + Math.floor(i / 6) * 18;
        const fill = st === 'F' ? (blink ? '#EB5757' : '#3A4160') : colors[st];
        S.push(R(x, y, 4, 7, 'border-radius:50%;background:' + fill + (st !== 'o' && fill !== '#3A4160' ? ';box-shadow:0 0 10px ' + fill : '')));
        if (st === 'F') { S.push(R(x - 1.2, y - 2, 6.4, 11, 'border:2px solid ' + c.alert + ';border-radius:4px')); S.push(L(x - 1.2, y - 9, 'Lamp fault · R2-C5', c.alert, k)); }
        else if (i === scan) S.push(R(x - 1, y - 1.6, 6, 10.2, 'border:1.5px solid ' + c.ok + ';border-radius:4px'));
      });
      [[74, 12, 'Gauge A', 0], [74, 54, 'Gauge B', 1.7]].forEach(([gx, gy, name, ph]) => {
        const ang = -40 + 35 * Math.sin(t / 900 + ph);
        S.push(R(gx, gy, 18, 32, 'border:2px solid ' + c.scene3 + ';border-radius:50%;background:' + c.scene2));
        S.push(R(gx + 8.7, gy + 4, 0.6, 12, 'background:' + c.hud + ';transform-origin:50% 100%;transform:rotate(' + r2(ang) + 'deg)'));
        S.push(R(gx + 8.2, gy + 14.5, 1.6, 3, 'background:#E6E8F2;border-radius:50%'));
        S.push(L(gx, gy + 33.5, name + ' · OK', c.ok, k));
      });
      return { S, alert: true, status: '1 lamp fault found · 23 lamps and 2 gauges normal', cam: 'CAM 04 · RELAY ROOM' };
    }

    function crowd(t, c, k) {
      const S = [];
      S.push(R(0, 0, 100, 76, 'background:' + c.scene2));
      S.push(R(0, 73, 100, 1.8, 'background:#E2B93B'));
      S.push(R(0, 82, 100, 2, 'background:#9AA3B5')); S.push(R(0, 93, 100, 2, 'background:#9AA3B5'));
      const surge = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / 9000);
      let near = 0; const people = [];
      for (let i = 0; i < 34; i++) {
        const bx = (i * 29.3 + 7) % 92 + 3; let by = (i * 17.9 + 11) % 52 + 8;
        if (i % 3 === 0) by = by + surge * (66 - by) * 0.85;
        const x = bx + 2.2 * Math.sin(t / 1700 + i); const y = by + 1.6 * Math.cos(t / 2100 + i * 1.3);
        if (y > 56) near++; people.push([x, y]);
      }
      const crowded = near >= 7;
      if (crowded) { S.push(R(0, 55, 100, 18, 'background:' + rgba(c.alert, 0.18) + ';border-top:2px dashed ' + c.alert)); S.push(L(1, 49, 'Crowding near platform edge', c.alert, k)); }
      people.forEach(([x, y]) => S.push(R(x, y, 1.6, 2.8, 'border-radius:50%;background:#D7DDEC;box-shadow:0 0 0 2px ' + rgba(c.ok, 0.55))));
      S.push(L(1.5, 12, 'People: 34 · Near edge: ' + near, c.hud, k));
      return { S, alert: crowded, status: crowded ? 'Crowding near platform edge: staff alerted' : 'Density normal', cam: 'CAM 05 · PLATFORM 2' };
    }


    function axle(t, c, k) {
      const S = []; const L_ = 26, GAP = 2, P = L_ + GAP; const OFFS = [3, 9, L_ - 9, L_ - 3];
      const travel = t * 0.012; const LINE = 50; const BASE = 120;
      for (let i = 0; i < 30; i++) S.push(R((i * 9.7) % 100, (i * 7.3) % 22 + 2, 0.4, 0.7, 'background:#2A3048;border-radius:50%'));
      S.push(R(0, 20, 100, 4, 'background:' + c.scene2 + ';opacity:0.7'));
      S.push(R(0, 79, 100, 21, 'background:#3A3530'));
      for (let i = 0; i < 26; i++) S.push(R(i * 4, 81 + (i % 3) * 5, 2.2, 2.4, 'background:#4E463E;border-radius:40%'));
      S.push(R(0, 76.5, 100, 2.6, 'background:#9AA3B5'));
      const w0 = Math.floor((travel - 100) / P) - 1;
      for (let wi = w0; wi < w0 + 6; wi++) {
        if (wi < 0) continue;
        const x0 = wi * P + 100 - travel;
        S.push(R(x0, 33, L_, 32, 'background:' + c.scene3 + ';border-radius:3px'));
        S.push(R(x0 + 1.5, 37, L_ - 3, 2, 'background:' + rgba(c.hud, 0.35)));
        S.push(R(x0 + 1.5, 58, L_ - 3, 1.2, 'background:#1E2438'));
        [[0, 1], [2, 3]].forEach(([a, b]) => S.push(R(x0 + OFFS[a] - 2.6, 65, OFFS[b] - OFFS[a] + 5.2, 4.5, 'background:#252B40;border-radius:2px')));
        OFFS.forEach((o) => {
          const cx = x0 + o;
          S.push(R(cx - 2.4, 67.6, 4.8, 8.53, 'background:#5F6679;border:2px solid #AEB4C4;border-radius:50%'));
          S.push(R(cx - 0.6, 71, 1.2, 2.13, 'background:#2A3048;border-radius:50%'));
          if (cx > 14 && cx < 86) {
            const near = Math.abs(cx - LINE) < 3.2;
            S.push(R(cx - 2.8, 65.8, 5.6, 11.6, 'border:1.5px solid ' + (near ? c.hud : c.ok) + ';border-radius:3px;' + (near ? 'background:' + rgba(c.hud, 0.14) : 'opacity:0.9')));
            if (near) S.push(L(cx - 2.8, 58.6, 'Axle 0.98', c.hud, k));
          }
        });
      }
      let count = BASE;
      OFFS.forEach((o) => { const d = travel - (100 - LINE) - o; if (d >= 0) count += Math.floor(d / P) + 1; });
      S.push(R(LINE, 31, 0.01, 55, 'border-left:2px dashed ' + rgba(c.hud, 0.85)));
      S.push(L(LINE + 0.8, 24.5, 'Count line', c.hud, k));
      S.push(L(1.5, 12, 'Axles counted: ' + count, c.hud, k));
      const S2 = S.filter((sh) => { const m = /left:(-?[\d.]+)%;top:[^;]+;width:([\d.]+)%/.exec(sh.style); return !m || (Number(m[1]) < 100 && Number(m[1]) + Number(m[2]) > 0); }).map((sh) => {
        const m = /left:(-?[\d.]+)%;top:([^;]+);width:([\d.]+)%/.exec(sh.style); if (!m) return sh;
        const x = Number(m[1]), w = Number(m[3]); if (x + w <= 100 || /border-radius:50%/.test(sh.style)) return sh;
        return { style: sh.style.replace('width:' + m[3] + '%', 'width:' + r2(100 - x) + '%'), text: sh.text };
      });
      return { S: S2, alert: false, status: 'Train passing · ' + count + ' axles counted', cam: 'CAM 01 · TRACKSIDE' };
    }

    const FN = { track, safety, crossing, relay, crowd, axle };

    /**
     * Returns the inner HTML of a 16:9 scene at time t (ms).
     * opts.hud: show camera label and status chip (default true)
     * opts.labelSize: px size of detection labels (default 11)
     */
    function sceneHTML(id, t, theme, opts) {
      const o = opts || {};
      const c = PALETTES[theme] || PALETTES.india;
      const k = o.labelSize || 11;
      const res = (FN[id] || track)(t, c, k);
      let html = toHTML(res.S);
      if (o.hud !== false) {
        const blink = Math.floor(t / 500) % 2 === 0;
        html += '<div style="position:absolute;left:12px;top:10px;display:flex;align-items:center;gap:8px;font-family:Inter,system-ui,sans-serif;font-size:' + k + 'px;font-weight:600;letter-spacing:0.08em;color:#E6E8F2"><span style="width:8px;height:8px;border-radius:50%;background:' + (blink ? '#EB5757' : '#7A3030') + '"></span><span>' + esc(res.cam) + ' · LIVE</span></div>';
        html += '<div style="position:absolute;right:12px;top:10px;font-family:Inter,system-ui,sans-serif;font-size:' + k + 'px;font-weight:600;letter-spacing:0.08em;color:' + c.hud + '">ON-DEVICE · OFFLINE</div>';
        html += '<div style="position:absolute;left:12px;bottom:12px;max-width:calc(100% - 24px);font-family:Inter,system-ui,sans-serif;font-size:' + (k + 2) + 'px;font-weight:600;padding:5px 11px;border-radius:6px;color:#10132A;background:' + (res.alert ? c.alert : c.ok) + '">' + esc(res.status) + '</div>';
      }
      return { html, status: res.status, alert: res.alert };
    }

    /** Style for the scene container element. */
    function sceneBoxStyle(theme, radius) {
      const c = PALETTES[theme] || PALETTES.india;
      return 'position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;contain:paint;clip-path:inset(0 round ' + (radius == null ? 16 : radius) + 'px);border-radius:' + (radius == null ? 16 : radius) + 'px;background:' + c.sceneBg;
    }

    /* ---------------- See / Decide / Act loop ---------------- */

    function seeShapes(t, c) {
      const S = [];
      S.push(R(0, 64, 100, 12, 'background:' + c.scene3));
      for (let i = 0; i < 9; i++) S.push(R(i * 12 + 2, 68, 3.2, 4.4, 'background:#454E70;border-radius:50%'));
      S.push(R(6, 4, 14, 12, 'background:#2C3350;border-radius:4px;border:1px solid #454E70'));
      S.push(R(10, 15, 6, 4, 'background:#2C3350'));
      S.push(R(10.5, 7, 5, 6, 'border-radius:50%;background:' + c.hud + ';opacity:0.9'));
      const gap = 34; const travel = t * 0.009; const base = Math.floor(travel / gap); const off = travel % gap;
      for (let q = -1; q < 4; q++) {
        const x = q * gap + off - 10; const idx = base - q; const bad = ((idx % 3) + 3) % 3 === 1;
        S.push(R(x, 46, 16, 18, 'background:#8E9BB8;border-radius:4px'));
        if (bad) S.push(R(x + 4, 52, 7, 1.6, 'background:#2A3048;transform:rotate(-24deg)'));
        if (x > 14 && x < 76) {
          const col = bad ? c.alert : c.ok;
          S.push(R(x - 1.5, 43, 19, 24, 'border:' + (bad ? 2 : 1.5) + 'px solid ' + col + ';border-radius:4px'));
          S.push(L(x - 1.5, 33, bad ? 'Defect 0.93' : 'OK 0.98', col));
        }
      }
      return S;
    }
    function decideShapes(t, c) {
      const S = [];
      for (let i = 0; i < 7; i++) {
        S.push(R(16 + i * 11, 4, 2, 6, 'background:#5A6384')); S.push(R(16 + i * 11, 90, 2, 6, 'background:#5A6384'));
        S.push(R(4, 16 + i * 11, 4, 3, 'background:#5A6384')); S.push(R(92, 16 + i * 11, 4, 3, 'background:#5A6384'));
      }
      S.push(R(8, 10, 84, 80, 'background:#151A2E;border:2px solid #454E70;border-radius:10px'));
      const active = Math.floor(t / 450) % 4;
      ['Image signal processor', 'Vision processor', 'ML accelerator', 'Application CPU'].forEach((name, i) => {
        const x = 14 + (i % 2) * 37, y = 16 + Math.floor(i / 2) * 35; const on = i === active;
        const s = R(x, y, 35, 32, 'border-radius:6px;display:flex;align-items:flex-end;padding:8px;font-family:Inter,system-ui,sans-serif;font-size:11px;line-height:14px;font-weight:600;' + (on ? 'background:' + c.hud + ';color:#10132A;box-shadow:0 0 18px ' + c.hud : 'background:#232A44;color:' + c.dim));
        s.text = name; S.push(s);
      });
      return S;
    }
    function actShapes(t, c) {
      const S = [];
      S.push(R(0, 86, 100, 14, 'background:' + c.scene3));
      S.push(R(66, 60, 28, 26, 'border:2px solid #5A6384;border-top:none;border-radius:0 0 6px 6px;background:#1B2136'));
      const lab = R(66, 70, 28, 6, 'text-align:center;font-family:Inter,system-ui,sans-serif;font-size:11px;font-weight:600;color:' + c.dim); lab.text = 'Rejected'; S.push(lab);
      S.push(R(12, 74, 22, 12, 'background:#3A4262;border-radius:6px 6px 0 0'));
      return S;
    }

    /** Returns the full HTML of the three-panel loop at time t. */
    function pipelineHTML(t, theme) {
      const c = PALETTES[theme] || PALETTES.india;
      const cycle = 3600; const s = 0.5 - 0.5 * Math.cos((2 * Math.PI * (t % cycle)) / cycle);
      const th1 = -112 + 58 * s, th2 = 62 + 34 * s;
      const arm =
        '<div style="position:absolute;left:23%;top:72%;width:38%;height:12px;margin-top:-6px;background:#C9CFDF;border-radius:6px;transform-origin:0 50%;transform:rotate(' + r2(th1) + 'deg)">' +
        '<div style="position:absolute;left:100%;top:1px;width:78%;height:10px;margin-left:-6px;background:#AEB6CC;border-radius:5px;transform-origin:0 50%;transform:rotate(' + r2(th2) + 'deg)">' +
        '<div style="position:absolute;left:100%;top:-6px;width:12px;height:22px;background:' + c.hud + ';border-radius:3px">' +
        '<div style="position:absolute;left:8px;top:4px;width:14px;height:14px;border-radius:2px;background:#8E9BB8;opacity:' + (s > 0.25 ? 1 : 0) + '"></div></div></div></div>' +
        '<div style="position:absolute;left:23%;top:72%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#E6E8F2;border:3px solid #3A4262"></div>';
      const events = ['Defect found · part removed', 'Part OK · passed', 'Part OK · passed'];
      const last = events[Math.floor(t / cycle) % 3];
      const panels = [
        ['01 · See', 'Perception', toHTML(seeShapes(t, c)), 'Cameras and sensors capture the scene and a model spots the defect.'],
        ['02 · Decide', 'On-device inference', toHTML(decideShapes(t, c)), 'The model runs on the edge chip itself, in real time and within a tight power budget.'],
        ['03 · Act', 'Physical response', toHTML(actShapes(t, c)) + arm, 'Last action: ' + last + '.']
      ];
      let html = '<div style="display:flex;flex-wrap:wrap;gap:16px;font-family:Inter,system-ui,sans-serif">';
      panels.forEach(([kick, title, inner, foot]) => {
        html += '<div style="flex:1 1 300px;min-width:0;display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:22px;background:' + (theme === 'global' ? '#11132B' : '#161C30') + '">' +
          '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px"><p style="margin:0;font-size:12px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:' + c.hud + '">' + kick + '</p><p style="margin:0;font-family:Inter Tight,Inter,system-ui,sans-serif;font-size:20px;font-weight:500;color:' + c.light + '">' + title + '</p></div>' +
          '<div style="position:relative;width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:14px;background:' + (theme === 'global' ? '#1A1D3D' : '#20273F') + '">' + inner + '</div>' +
          '<p style="margin:0;font-size:14px;line-height:1.5;color:' + c.dim + '">' + esc(foot) + '</p></div>';
      });
      html += '<div style="flex:1 1 100%;display:flex;flex-direction:column;gap:8px;padding:4px 4px 0"><div style="position:relative;height:3px;border-radius:3px;overflow:hidden;background:' + c.line + '"><div style="position:absolute;top:0;height:100%;width:22%;border-radius:3px;background:' + c.grad + ';left:' + r2(((t / 22) % 122) - 22) + '%"></div></div>' +
        '<p style="margin:0;font-size:13px;color:' + c.muted + '">One loop, entirely on the device: no cloud round trip between seeing and acting.</p></div></div>';
      return html;
    }

    /* ---------------- mounting helpers ---------------- */

    const now = () => (typeof window !== 'undefined' && typeof window.__AILABS_T === 'number' ? window.__AILABS_T : null);

    function loop(render, fps) {
      const start = performance.now(); let last = 0; let id = 0; let stopped = false;
      const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tick = (ts) => {
        if (stopped) return;
        const fixed = now();
        const t = fixed !== null ? fixed : (reduce ? 2600 : ts - start);
        if (fixed !== null || ts - last > 1000 / (fps || 15)) { render(t); last = ts; }
        if (!reduce || fixed !== null) id = requestAnimationFrame(tick);
      };
      render(now() !== null ? now() : 2600);
      id = requestAnimationFrame(tick);
      return () => { stopped = true; cancelAnimationFrame(id); };
    }

    /** Animates a scene inside el. Returns a stop function. */
    export function mountScene(el, id, theme, opts) {
      const o = opts || {};
      el.setAttribute('style', sceneBoxStyle(theme, o.radius) + (o.extraStyle || ''));
      el.setAttribute('role', 'img');
      const meta = SCENES.find((s) => s.id === id) || SCENES[0];
      return loop((t) => {
        const res = sceneHTML(id, t, theme, o);
        el.innerHTML = res.html;
        el.setAttribute('aria-label', meta.title + ': illustrative animated demo. ' + res.status);
      }, o.fps);
    }

    /** Animates the See / Decide / Act loop inside el. Returns a stop function. */
    export function mountPipeline(el, theme, opts) {
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', 'Animated illustration of physical AI: a camera spots a defective part on a conveyor, an edge AI chip processes the image on the device, and a robot arm removes the part.');
      return loop((t) => { el.innerHTML = pipelineHTML(t, theme); }, (opts && opts.fps) || 15);
    }


export function mountVisualScenes() {
  const els = [...document.querySelectorAll('[data-scene]')];
  if (!els.length) return () => {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const visible = new Set();
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }));
  els.forEach((el) => {
    el.setAttribute('style', sceneBoxStyle('india', 0));
    observer.observe(el);
  });
  const draw = (time) => els.forEach((el) => {
    if (!visible.has(el) && el.dataset.drawn) return;
    el.innerHTML = sceneHTML(el.dataset.scene, +(el.dataset.at || 0) + time, 'india', { hud: false, labelSize: 12 }).html;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', el.dataset.label || 'Animated demo of a physical AI system');
    el.dataset.drawn = 'true';
  });
  draw(0);
  let frame = 0;
  if (!reduce) {
    let last = 0;
    const start = performance.now();
    const tick = (time) => {
      if (time - last > 66) { draw(time - start); last = time; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
