'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/* ============================================================================
 * Monochrome ASCII-Mosaic Jellyfish School (Ported from Eridanus WebUI Next)
 * Boids Flocking + 2D Ocean Curl Noise + Per-Visit Random Spawn + Upright Bell
 * ============================================================================ */

const JELLY_CHARS = ' .:-=+*#%@';
const STORAGE_KEY = 'eridanus_docs_jellyfish_enabled';

interface Jellyfish {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  angVel: number;
  bellTilt: number;
  pulsePhase: number;
  pulseAmp: number;
  tentacleDrift: number;
  baseSpeed: number;
  size: number;
  depthAlpha: number;
  pulseRate: number;
  indivSeed: number;
  tint: 'cool' | 'warm';
  tentacleCount: number;
}

function oceanStreamPotential(x: number, y: number): number {
  return (
    Math.sin(x * 1.15 + y * 0.45) * 0.5 +
    Math.cos(x * 0.55 - y * 1.25 + 1.7) * 0.38 +
    Math.sin(x * 1.95 - y * 1.6 + 3.1) * 0.18
  );
}

function evalOceanCurlFlow(
  x: number,
  y: number,
  sec: number,
  seedOff: number,
): { fx: number; fy: number } {
  const sx = x * 1.25 + seedOff * 0.37 + sec * 0.045;
  const sy = y * 1.25 + seedOff * 0.61 - sec * 0.032;
  const e = 0.05;
  const dPsiDy = (oceanStreamPotential(sx, sy + e) - oceanStreamPotential(sx, sy - e)) / (2 * e);
  const dPsiDx = (oceanStreamPotential(sx + e, sy) - oceanStreamPotential(sx - e, sy)) / (2 * e);
  const mag = Math.hypot(dPsiDy, -dPsiDx) || 1;
  return { fx: dPsiDy / mag, fy: -dPsiDx / mag };
}

function evalJellyfishMask(
  lx: number,
  ly: number,
  pulsePhase: number,
  tentacleDrift: number,
  tentacleCount: number,
  pulseAmp: number,
): number {
  const rawSin = 0.5 + 0.5 * Math.sin(pulsePhase);
  const contract = Math.pow(rawSin, 2.0) * pulseAmp;
  const parachuteOpen = (1 - pulseAmp) * 0.055;

  // 1. Translucent Umbrella Bell Dome
  const bellH = 0.44 + 0.06 * contract - parachuteOpen * 0.45;
  const bellW = 0.44 - 0.09 * contract + parachuteOpen;
  if (ly >= -0.07 && ly <= bellH + 0.04) {
    const ny = (ly + 0.04) / (bellH + 0.04);
    if (ny >= 0 && ny <= 1.02) {
      const rimScallop = Math.sin(lx * 22.0 + pulsePhase * 0.35) * 0.016 * (1 - ny);
      const halfW = bellW * Math.pow(Math.max(0, 1 - Math.pow(ny, 1.85)), 0.52) + rimScallop;
      const ax = Math.abs(lx);
      if (ax < halfW) {
        const edgeRatio = ax / Math.max(halfW, 0.001);
        const wall = Math.pow(edgeRatio, 1.55) * 0.62;
        const rim = Math.exp(-Math.pow((ny - 0.08) * 8.0, 2)) * 0.65;
        const apex = Math.exp(-Math.pow((ny - 0.84) * 4.5, 2)) * 0.38;
        const radial = Math.pow(0.5 + 0.5 * Math.cos(lx * 20.0), 6.0) * (0.24 + 0.32 * (1 - ny));
        return Math.min(1, 0.22 + wall + rim + apex + radial);
      }
    }
  }

  // 2. Trailing Oral Arms & Slender Tentacles
  if (ly < 0.02 && ly > -1.32) {
    const dist = -ly;
    const curveOffset = tentacleDrift * dist * dist * 0.52;
    const spread = 1 + (1 - pulseAmp) * 0.16;
    let maxT = 0;

    if (tentacleCount >= 4) {
      for (let a = -1; a <= 1; a += 2) {
        const len = 0.74;
        if (dist < len) {
          const prog = dist / len;
          const sway =
            curveOffset +
            a * 0.06 * spread * (1 - prog * 0.45) +
            Math.sin(pulsePhase * 0.9 - dist * 5.6 + a * 0.9) * (0.05 + prog * 0.14);
          const armW = (0.048 + 0.016 * Math.sin(dist * 24.0)) * (1 - prog * 0.72);
          const d = Math.abs(lx - sway);
          if (d < armW) {
            const val = (1 - d / armW) * (1 - prog * 0.65) * 0.78;
            if (val > maxT) maxT = val;
          }
        }
      }
    }

    for (let i = 0; i < tentacleCount; i++) {
      const frac = tentacleCount === 1 ? 0 : (i / (tentacleCount - 1)) * 2 - 1;
      const anchor = frac * 0.31 * spread;
      const len = 0.78 + (i % 2 === 0 ? 0.34 : 0.14);
      if (dist >= len) continue;
      const prog = dist / len;
      const baseAnchor = anchor * (1 - 0.18 * contract) * (1 - prog * 0.22);
      const sway =
        curveOffset +
        baseAnchor +
        Math.sin(pulsePhase * 0.85 - dist * 4.8 + i * 1.25) * (0.04 + prog * 0.17) +
        Math.cos(pulsePhase * 0.42 - dist * 2.2 + i * 0.7) * 0.028 * prog;
      const tWidth = (tentacleCount <= 3 ? 0.062 : 0.032) * (1 - prog * 0.52);
      const d = Math.abs(lx - sway);
      if (d < tWidth) {
        const val = (1 - d / tWidth) * (1 - prog * 0.64) * (tentacleCount <= 3 ? 0.78 : 0.74);
        if (val > maxT) maxT = val;
      }
    }

    return maxT;
  }

  return 0;
}

export function AsciiJellyfishBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef<boolean>(true);
  const pathname = usePathname();
  const isHome = pathname === '/' || pathname === '';

  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === '0') setEnabled(false);
    } catch {
      // ignore storage restrictions
    }

    const syncTheme = () => {
      const html = document.documentElement;
      const dark = html.classList.contains('dark');
      darkRef.current = dark;
      setIsDark(dark);
    };
    syncTheme();

    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (!mounted || !enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      canvas.width = Math.max(1, window.innerWidth);
      canvas.height = Math.max(1, window.innerHeight);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const specs: Array<{
      size: number;
      depthAlpha: number;
      baseSpeed: number;
      pulseRate: number;
      tint: 'cool' | 'warm';
      tentacleCount: number;
    }> = [
      { size: 1.0, depthAlpha: 1.0, baseSpeed: 0.034, pulseRate: 1.32, tint: 'cool', tentacleCount: 6 },
      { size: 0.88, depthAlpha: 0.94, baseSpeed: 0.031, pulseRate: 1.24, tint: 'warm', tentacleCount: 6 },
      { size: 0.62, depthAlpha: 0.84, baseSpeed: 0.039, pulseRate: 1.56, tint: 'cool', tentacleCount: 4 },
      { size: 0.56, depthAlpha: 0.8, baseSpeed: 0.037, pulseRate: 1.68, tint: 'warm', tentacleCount: 4 },
      { size: 0.52, depthAlpha: 0.76, baseSpeed: 0.038, pulseRate: 1.62, tint: 'cool', tentacleCount: 4 },
      { size: 0.34, depthAlpha: 0.68, baseSpeed: 0.045, pulseRate: 2.12, tint: 'cool', tentacleCount: 3 },
      { size: 0.3, depthAlpha: 0.62, baseSpeed: 0.044, pulseRate: 2.28, tint: 'warm', tentacleCount: 3 },
      { size: 0.32, depthAlpha: 0.64, baseSpeed: 0.042, pulseRate: 2.04, tint: 'cool', tentacleCount: 3 },
      { size: 0.27, depthAlpha: 0.58, baseSpeed: 0.047, pulseRate: 2.42, tint: 'warm', tentacleCount: 3 },
      { size: 0.29, depthAlpha: 0.6, baseSpeed: 0.044, pulseRate: 2.22, tint: 'cool', tentacleCount: 3 },
    ];

    const initAspect = canvas.width / Math.max(canvas.height, 1);
    const initInvAspect = canvas.height / Math.max(canvas.width, 1);
    const globalFlowSeed = Math.random() * 600;
    const jellies: Jellyfish[] = [];

    for (const sp of specs) {
      let bx = 0.5;
      let by = 0.5;
      let bestMinD = -1;
      for (let k = 0; k < 28; k++) {
        const cx = 0.14 + Math.random() * 0.72;
        const cy = 0.16 + Math.random() * 0.68;
        let md = 99;
        for (const o of jellies) {
          md = Math.min(md, Math.hypot((cx - o.x) * initAspect, cy - o.y));
        }
        if (md > bestMinD) {
          bestMinD = md;
          bx = cx;
          by = cy;
        }
      }
      const away = Math.atan2(by - 0.5, (bx - 0.5) * initAspect);
      const angle = away + (Math.random() < 0.5 ? 1 : -1) * (0.75 + Math.random() * 1.05);
      const speedJitter = sp.baseSpeed * (0.9 + Math.random() * 0.2);
      const initVx = Math.cos(angle) * speedJitter * initInvAspect;
      const initVy = Math.sin(angle) * speedJitter;
      const initTilt = Math.max(-0.78, Math.min(0.78, Math.cos(angle) * 0.62));
      const initClimbing = initVy < 0;

      jellies.push({
        x: bx,
        y: by,
        vx: initVx,
        vy: initVy,
        angle,
        angVel: 0,
        bellTilt: initTilt,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseAmp: initClimbing ? 0.92 : 0.46,
        tentacleDrift: -Math.cos(angle) * 0.22,
        baseSpeed: speedJitter,
        size: sp.size,
        depthAlpha: sp.depthAlpha,
        pulseRate: sp.pulseRate * (0.92 + Math.random() * 0.16),
        indivSeed: globalFlowSeed + (Math.random() - 0.5) * 1.8,
        tint: sp.tint,
        tentacleCount: sp.tentacleCount,
      });
    }

    let raf = 0;
    let last = performance.now();
    let lastDraw = 0;

    const draw = (now: number) => {
      if (document.hidden) {
        last = now;
        raf = requestAnimationFrame(draw);
        return;
      }
      if (now - lastDraw < 33 && lastDraw !== 0) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const sec = now * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      const dark = darkRef.current;

      ctx.clearRect(0, 0, w, h);
      const cell = 11;
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      ctx.font = "9.5px ui-monospace, 'Cascadia Mono', Consolas, monospace";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (!reduced) {
        const aspect = w / Math.max(h, 1);
        const invAspect = h / Math.max(w, 1);

        const snap = jellies.map((j) => ({
          x: j.x,
          y: j.y,
          angle: j.angle,
          size: j.size,
        }));

        for (let i = 0; i < jellies.length; i++) {
          const jf = jellies[i];
          const fwdX = Math.cos(jf.angle);
          const fwdY = Math.sin(jf.angle);

          const climbFactor = Math.max(0, Math.min(1, 0.5 - fwdY * 0.72));
          const effectivePulseRate = jf.pulseRate * (0.54 + 0.52 * climbFactor);
          jf.pulsePhase += dt * effectivePulseRate;
          const targetPulseAmp = 0.4 + 0.6 * climbFactor;
          jf.pulseAmp += (targetPulseAmp - jf.pulseAmp) * Math.min(1, dt * 2.2);

          const thrust = Math.pow(0.5 + 0.5 * Math.sin(jf.pulsePhase - 0.45), 2.0);
          const climbSpeed = jf.baseSpeed * (0.44 + 1.12 * thrust);
          const sinkSpeed = jf.baseSpeed * (0.56 + 0.24 * thrust);
          const speed = sinkSpeed + (climbSpeed - sinkSpeed) * climbFactor;

          const flow = evalOceanCurlFlow(jf.x * aspect, jf.y, sec, jf.indivSeed);

          let sepX = 0;
          let sepY = 0;
          let aliX = 0;
          let aliY = 0;
          let aliW = 0;
          let cohX = 0;
          let cohY = 0;
          let cohN = 0;
          const sepRadius = 0.22 + jf.size * 0.14;
          const flockRadius = 0.54;

          for (let j = 0; j < snap.length; j++) {
            if (i === j) continue;
            const o = snap[j];
            const dx = (jf.x - o.x) * aspect;
            const dy = jf.y - o.y;
            const d = Math.hypot(dx, dy);
            if (d < 1e-5) continue;
            if (d < sepRadius) {
              const wSep = Math.pow(1 - d / sepRadius, 1.5);
              sepX += (dx / d) * wSep;
              sepY += (dy / d) * wSep;
            } else if (d < flockRadius) {
              const sim = 1 - Math.min(0.7, Math.abs(jf.size - o.size));
              aliX += Math.cos(o.angle) * sim;
              aliY += Math.sin(o.angle) * sim;
              aliW += sim;
              if (d > sepRadius * 1.35) {
                cohX += -dx / d;
                cohY += -dy / d;
                cohN++;
              }
            }
          }
          if (aliW > 0) {
            aliX /= aliW;
            aliY /= aliW;
          }
          if (cohN > 0) {
            cohX /= cohN;
            cohY /= cohN;
          }

          let wallX = 0;
          let wallY = 0;
          const mX = 0.19;
          const mY = 0.23;
          if (jf.x < mX) {
            const p = (mX - jf.x) / mX;
            wallX += p * 3.0 + Math.max(0, -fwdX) * (1.8 + p * 4.0);
          } else if (jf.x > 1 - mX) {
            const p = (jf.x - (1 - mX)) / mX;
            wallX -= p * 3.0 + Math.max(0, fwdX) * (1.8 + p * 4.0);
          }
          if (jf.y < mY) {
            const p = (mY - jf.y) / mY;
            wallY += p * 3.0 + Math.max(0, -fwdY) * (1.8 + p * 4.0);
          } else if (jf.y > 1 - mY) {
            const p = (jf.y - (1 - mY)) / mY;
            wallY -= p * 3.0 + Math.max(0, fwdY) * (1.8 + p * 4.0);
          }
          const wallUrgency = Math.min(1, Math.hypot(wallX, wallY) * 0.45);
          const interiorScale = 1 - wallUrgency * 0.9;

          const dirX =
            fwdX * (0.6 * interiorScale) +
            (flow.fx * 0.56 + sepX * 1.1 + aliX * 0.28 + cohX * 0.1) * interiorScale +
            wallX;
          const dirY =
            fwdY * (0.6 * interiorScale) +
            (flow.fy * 0.56 + sepY * 1.1 + aliY * 0.28 + cohY * 0.1) * interiorScale +
            wallY;

          const desiredAngle = Math.atan2(dirY, dirX);
          let diff = Math.atan2(
            Math.sin(desiredAngle - jf.angle),
            Math.cos(desiredAngle - jf.angle),
          );
          if (Math.abs(diff) > 2.35) {
            const cross = fwdX * (0.5 - jf.y) - fwdY * ((0.5 - jf.x) * aspect);
            diff = (cross >= 0 ? 1 : -1) * Math.abs(diff);
          }

          const minR = (0.14 + jf.size * 0.03) * (1 - wallUrgency * 0.35);
          const maxAngVel = speed / minR;
          const targetAngVel = Math.max(-maxAngVel, Math.min(maxAngVel, diff * 1.45));
          jf.angVel += (targetAngVel - jf.angVel) * Math.min(1, dt * 4.2);
          jf.angle += jf.angVel * dt;

          jf.vx += (Math.cos(jf.angle) * speed * invAspect - jf.vx) * Math.min(1, dt * 4.8);
          jf.vy += (Math.sin(jf.angle) * speed - jf.vy) * Math.min(1, dt * 4.8);
          jf.x += jf.vx * dt;
          jf.y += jf.vy * dt;

          const vxNorm = jf.vx * aspect;
          const vyNorm = jf.vy;
          const spdNorm = Math.max(0.008, Math.hypot(vxNorm, vyNorm));
          const climbTilt = Math.max(
            -0.86,
            Math.min(0.86, Math.atan2(vxNorm, Math.max(0.008, -vyNorm)) * 0.85),
          );
          const sinkTilt = Math.max(-0.45, Math.min(0.45, (vxNorm / spdNorm) * 0.42));
          const desiredTilt = sinkTilt + (climbTilt - sinkTilt) * climbFactor;
          jf.bellTilt += (desiredTilt - jf.bellTilt) * Math.min(1, dt * 2.4);

          const bellAngle = -Math.PI / 2 + jf.bellTilt;
          const bFx = Math.cos(bellAngle);
          const bFy = Math.sin(bellAngle);
          const lateralSlip = (-vxNorm * bFy + vyNorm * bFx) / spdNorm;
          const targetDrift = Math.max(
            -0.78,
            Math.min(0.78, -lateralSlip * 0.55 - (desiredTilt - jf.bellTilt) * 0.45),
          );
          jf.tentacleDrift += (targetDrift - jf.tentacleDrift) * Math.min(1, dt * 3.0);

          if (jf.x < 0.03) jf.x = 0.03;
          else if (jf.x > 0.97) jf.x = 0.97;
          if (jf.y < 0.04) jf.y = 0.04;
          else if (jf.y > 0.96) jf.y = 0.96;
        }
      }

      const scaleUnit = Math.min(w, h) * 0.3;

      for (let r = 0; r < rows; r++) {
        const py = r * cell + cell * 0.5;
        for (let c = 0; c < cols; c++) {
          const px = c * cell + cell * 0.5;
          let best = 0;
          let bestAlpha = 0;
          let tint: 'cool' | 'warm' = 'cool';

          for (const jf of jellies) {
            const jx = jf.x * w;
            const jy = jf.y * h;
            const dx = px - jx;
            const dy = py - jy;
            const rad = scaleUnit * jf.size;
            if (dx * dx + dy * dy > rad * rad * 1.95) continue;

            const bellAngle = -Math.PI / 2 + jf.bellTilt;
            const fx = Math.cos(bellAngle);
            const fy = Math.sin(bellAngle);
            const ly = (dx * fx + dy * fy) / rad;
            const lx = (-dx * fy + dy * fx) / rad;
            const m = evalJellyfishMask(
              lx,
              ly,
              jf.pulsePhase,
              jf.tentacleDrift,
              jf.tentacleCount,
              jf.pulseAmp,
            );
            const weighted = m * jf.depthAlpha;
            if (weighted > bestAlpha) {
              bestAlpha = weighted;
              best = m;
              tint = jf.tint;
            }
          }

          if (bestAlpha < 0.06) {
            let hInt = Math.imul(c + 37, 374761393) ^ Math.imul(r + 91, 668265263);
            hInt = Math.imul(hInt ^ (hInt >>> 13), 1274126177);
            const hv = ((hInt ^ (hInt >>> 16)) >>> 0) / 4294967295;
            if (hv > 0.9965) {
              const tw = 0.4 + 0.6 * Math.sin(sec * 1.4 + hv * 60);
              ctx.fillStyle = dark
                ? `rgba(180, 190, 210, ${0.2 * tw})`
                : `rgba(32, 34, 38, ${0.2 * tw})`;
              ctx.fillRect(c * cell + 4, r * cell + 4, 2, 2);
            }
            continue;
          }

          if (dark) {
            ctx.fillStyle =
              tint === 'cool'
                ? `rgba(148, 168, 198, ${bestAlpha * 0.28})`
                : `rgba(186, 174, 158, ${bestAlpha * 0.24})`;
          } else {
            ctx.fillStyle =
              tint === 'cool'
                ? `rgba(20, 21, 24, ${bestAlpha * 0.20})`
                : `rgba(64, 66, 72, ${bestAlpha * 0.16})`;
          }
          ctx.fillRect(c * cell + 0.5, r * cell + 0.5, cell - 1, cell - 1);

          const chIdx = Math.min(
            JELLY_CHARS.length - 1,
            Math.max(1, Math.floor(best * (JELLY_CHARS.length - 1))),
          );
          const ch = JELLY_CHARS[chIdx];
          ctx.fillStyle = dark
            ? `rgba(235, 240, 248, ${bestAlpha * 0.76})`
            : tint === 'cool'
              ? `rgba(14, 15, 18, ${bestAlpha * 0.84})`
              : `rgba(42, 44, 49, ${bestAlpha * 0.76})`;
          ctx.fillText(ch, px, py + 0.5);
        }
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [mounted, enabled]);

  const toggle = () => {
    setEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  if (!mounted) return null;

  const canvasOpacity = isHome ? (isDark ? 0.96 : 0.92) : isDark ? 0.56 : 0.48;

  return (
    <>
      {enabled && (
        <div
          className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-opacity duration-500"
          style={{ opacity: canvasOpacity }}
          aria-hidden="true"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>
      )}
      <button
        type="button"
        onClick={toggle}
        title={enabled ? '关闭 ASCII 水母背景' : '开启 ASCII 水母背景'}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-card/85 px-3 py-1.5 text-xs font-medium text-fd-muted-foreground shadow-sm backdrop-blur-md transition hover:border-fd-foreground/30 hover:text-fd-foreground"
      >
        <span
          className={`inline-block size-1.5 rounded-full ${
            enabled ? 'bg-fd-foreground' : 'bg-fd-muted-foreground/40'
          }`}
        />
        <span>{enabled ? 'ASCII 水母' : '纯净背景'}</span>
      </button>
    </>
  );
}
