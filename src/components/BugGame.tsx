"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface Bug {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  age: number;
  life: number;
}

interface SquashFx {
  x: number;
  y: number;
  t: number;
}

interface OverlayState {
  visible: boolean;
  title: string;
  text: string;
  buttonLabel: string;
}

const ROUND_SECONDS = 20;
const BEST_STORAGE_KEY = "portfolio-bug-best";

function readCssVar(name: string): string {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

export default function BugGame() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreElRef = useRef<HTMLElement>(null);
  const timeElRef = useRef<HTMLElement>(null);
  const bestElRef = useRef<HTMLElement>(null);

  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const runningRef = useRef(false);
  const lastFrameRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const timeLeftRef = useRef(ROUND_SECONDS);
  const spawnAccRef = useRef(0);
  const scoreRef = useRef(0);
  const escapedRef = useRef(0);
  const bestRef = useRef(0);
  const bugsRef = useRef<Bug[]>([]);
  const fxRef = useRef<SquashFx[]>([]);

  const [overlay, setOverlay] = useState<OverlayState>({
    visible: true,
    title: "Squash the bugs",
    text: "Click or tap each bug before it gets away. You have 20 seconds.",
    buttonLabel: "Start",
  });

  const draw = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const W = widthRef.current;
    const H = heightRef.current;
    const bgColor = readCssVar("--bg");
    const lineColor = readCssVar("--line");
    const fgColor = readCssVar("--fg");
    const redColor = readCssVar("--red");
    const redTextColor = readCssVar("--red-text");

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = lineColor;
    for (let x = 16; x < W; x += 24) {
      for (let y = 16; y < H; y += 24) {
        ctx.fillRect(x, y, 2, 2);
      }
    }

    const bugs = bugsRef.current;
    for (let i = 0; i < bugs.length; i++) {
      const b = bugs[i];
      const ang = Math.atan2(b.vy, b.vx);
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(ang);
      const fade =
        b.age > b.life - 0.7
          ? 0.45 + 0.55 * Math.abs(Math.sin(b.age * 18))
          : 1;
      ctx.globalAlpha = fade;
      ctx.strokeStyle = fgColor;
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      for (let leg = -1; leg <= 1; leg++) {
        ctx.beginPath();
        ctx.moveTo(leg * 5, -b.r * 0.6);
        ctx.lineTo(leg * 8, -b.r * 1.05);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(leg * 5, b.r * 0.6);
        ctx.lineTo(leg * 8, b.r * 1.05);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(b.r * 0.7, -3);
      ctx.lineTo(b.r * 1.3, -8);
      ctx.moveTo(b.r * 0.7, 3);
      ctx.lineTo(b.r * 1.3, 8);
      ctx.stroke();
      ctx.fillStyle = redColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, b.r, b.r * 0.72, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.arc(b.r * 0.35, -3, 2, 0, Math.PI * 2);
      ctx.arc(b.r * 0.35, 3, 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const fx = fxRef.current;
    for (let j = 0; j < fx.length; j++) {
      const f = fx[j];
      ctx.globalAlpha = Math.max(0, 1 - f.t / 0.35);
      ctx.strokeStyle = redTextColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 6 + f.t * 80, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }, []);

  const spawn = useCallback(() => {
    const W = widthRef.current;
    const H = heightRef.current;
    const r = 13 + Math.random() * 6;
    const sp = 50 + Math.random() * 70 + (ROUND_SECONDS - timeLeftRef.current) * 3;
    const a = Math.random() * Math.PI * 2;
    bugsRef.current.push({
      x: r + Math.random() * Math.max(0, W - 2 * r),
      y: r + Math.random() * Math.max(0, H - 2 * r),
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      r,
      age: 0,
      life: 2.6,
    });
  }, []);

  const finish = useCallback(() => {
    runningRef.current = false;
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    bugsRef.current = [];
    fxRef.current = [];
    if (timeElRef.current) timeElRef.current.textContent = "0.0";

    const finalScore = scoreRef.current;
    const escaped = escapedRef.current;
    const isBest = finalScore > bestRef.current;
    if (isBest) {
      bestRef.current = finalScore;
      if (bestElRef.current) bestElRef.current.textContent = String(finalScore);
      try {
        localStorage.setItem(BEST_STORAGE_KEY, String(finalScore));
      } catch {
        // Ignore storage errors (e.g. private browsing restrictions).
      }
    }

    setOverlay({
      visible: true,
      title:
        isBest && finalScore > 0
          ? `New best: ${finalScore}`
          : `You squashed ${finalScore}`,
      text: `${escaped} got away. Again?`,
      buttonLabel: "Play again",
    });
    draw();
  }, [draw]);

  const tickRef = useRef<(t: number) => void>(() => {});

  useEffect(() => {
    tickRef.current = (t: number) => {
      if (!runningRef.current) return;
      const dt = Math.min((t - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = t;
      timeLeftRef.current -= dt;
      spawnAccRef.current += dt;

      const rate = Math.max(
        0.32,
        0.8 - (ROUND_SECONDS - timeLeftRef.current) * 0.025
      );
      if (spawnAccRef.current > rate) {
        spawnAccRef.current = 0;
        spawn();
      }

      const W = widthRef.current;
      const H = heightRef.current;
      const bugs = bugsRef.current;
      for (let i = 0; i < bugs.length; i++) {
        const b = bugs[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.age += dt;
        if (b.x < b.r || b.x > W - b.r) {
          b.vx *= -1;
          b.x = Math.min(Math.max(b.x, b.r), Math.max(b.r, W - b.r));
        }
        if (b.y < b.r || b.y > H - b.r) {
          b.vy *= -1;
          b.y = Math.min(Math.max(b.y, b.r), Math.max(b.r, H - b.r));
        }
      }

      bugsRef.current = bugs.filter((b) => {
        if (b.age > b.life) {
          escapedRef.current += 1;
          return false;
        }
        return true;
      });

      const fx = fxRef.current;
      for (let j = 0; j < fx.length; j++) {
        fx[j].t += dt;
      }
      fxRef.current = fx.filter((f) => f.t < 0.35);

      if (timeElRef.current) {
        timeElRef.current.textContent = Math.max(0, timeLeftRef.current).toFixed(1);
      }

      draw();

      if (timeLeftRef.current <= 0) {
        finish();
        return;
      }
      rafIdRef.current = requestAnimationFrame(tickRef.current);
    };
  }, [draw, finish, spawn]);

  useEffect(() => {
    try {
      const saved = parseInt(localStorage.getItem(BEST_STORAGE_KEY) || "0", 10) || 0;
      bestRef.current = saved;
      if (bestElRef.current) bestElRef.current.textContent = String(saved);
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions).
    }

    const resize = () => {
      const stage = stageRef.current;
      const cv = canvasRef.current;
      if (!stage || !cv) return;
      const ctx = cv.getContext("2d");
      if (!ctx) return;

      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      widthRef.current = rect.width;
      heightRef.current = rect.height;
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    const observer = new MutationObserver(() => {
      draw();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const handleMediaChange = () => draw();
    media.addEventListener("change", handleMediaChange);
    window.addEventListener("resize", resize);

    resize();

    return () => {
      runningRef.current = false;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      window.removeEventListener("resize", resize);
      observer.disconnect();
      media.removeEventListener("change", handleMediaChange);
    };
  }, [draw]);

  function handleStart() {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    bugsRef.current = [];
    fxRef.current = [];
    scoreRef.current = 0;
    escapedRef.current = 0;
    timeLeftRef.current = ROUND_SECONDS;
    spawnAccRef.current = 0;
    if (scoreElRef.current) scoreElRef.current.textContent = "0";
    if (timeElRef.current) timeElRef.current.textContent = "20.0";
    setOverlay((prev) => ({ ...prev, visible: false }));
    runningRef.current = true;
    lastFrameRef.current = performance.now();
    rafIdRef.current = requestAnimationFrame(tickRef.current);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!runningRef.current) return;
    const cv = canvasRef.current;
    if (!cv) return;
    const rect = cv.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const bugs = bugsRef.current;

    for (let i = bugs.length - 1; i >= 0; i--) {
      const b = bugs[i];
      const dx = px - b.x;
      const dy = py - b.y;
      if (dx * dx + dy * dy <= (b.r + 10) * (b.r + 10)) {
        bugs.splice(i, 1);
        scoreRef.current += 1;
        if (scoreElRef.current) {
          scoreElRef.current.textContent = String(scoreRef.current);
        }
        fxRef.current.push({ x: b.x, y: b.y, t: 0 });
        break;
      }
    }
  }

  return (
    <div className="game" aria-label="Bug squashing mini-game">
      <div className="hud">
        <span>
          squashed <b id="gScore" ref={scoreElRef}>0</b>
        </span>
        <span>
          time <b id="gTime" ref={timeElRef}>20.0</b>
        </span>
        <span>
          best <b id="gBest" ref={bestElRef}>0</b>
        </span>
      </div>
      <div className="stage" id="stage" ref={stageRef}>
        <canvas
          id="game"
          ref={canvasRef}
          aria-label="Game area: click or tap the bugs before they escape"
          onPointerDown={handlePointerDown}
        />
        <div className="overlay" id="gOverlay" hidden={!overlay.visible}>
          <h3 id="gTitle">{overlay.title}</h3>
          <p id="gText">{overlay.text}</p>
          <button
            className="btn red"
            id="gStart"
            type="button"
            onClick={handleStart}
          >
            {overlay.buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
