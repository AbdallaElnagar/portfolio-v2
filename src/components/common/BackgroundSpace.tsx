import { useEffect, useRef } from 'react';

/**
 * Calm, fuller starfield: slow drift, gentle twinkle, and soft mouse parallax.
 * No scroll warp or fast motion; density adapts to viewport size.
 */
export const BackgroundSpace = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let raf = 0;
    let W = 0;
    let H = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    interface Star { x: number; y: number; r: number; baseOpacity: number; phase: number; phaseSpeed: number; driftX: number; driftY: number; depth: number; cyan: boolean; }
    let stars: Star[] = [];
    const init = () => {
      const areaCount = Math.round((W * H) / 9000);
      const count = W < 768 ? Math.min(120, Math.max(80, areaCount)) : Math.min(260, Math.max(170, areaCount));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.25 + 0.35,
        baseOpacity: Math.random() * 0.38 + 0.16,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: Math.random() * 0.004 + 0.0015,
        driftX: (Math.random() - 0.5) * 0.03,
        driftY: (Math.random() - 0.5) * 0.02,
        depth: Math.random() * 0.8 + 0.2,
        cyan: Math.random() > 0.88,
      }));
    };
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      init();
    };
    resize();
    window.addEventListener('resize', resize);
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX / Math.max(W, 1) - 0.5) * 2;
      targetY = (event.clientY / Math.max(H, 1) - 0.5) * 2;
    };
    const onMouseLeave = () => { targetX = 0; targetY = 0; };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      mouseX += (targetX - mouseX) * 0.035;
      mouseY += (targetY - mouseY) * 0.035;
      for (const s of stars) {
        if (!reduced) {
          s.phase += s.phaseSpeed;
          s.x += s.driftX;
          s.y += s.driftY;
          if (s.x < -2) s.x = W + 2;
          if (s.x > W + 2) s.x = -2;
          if (s.y < -2) s.y = H + 2;
          if (s.y > H + 2) s.y = -2;
        }
        ctx.globalAlpha = s.baseOpacity * (0.75 + 0.25 * Math.sin(s.phase));
        ctx.fillStyle = s.cyan ? '#a5e3ff' : '#ffffff';
        ctx.beginPath();
        const offsetX = reduced ? 0 : -mouseX * 14 * s.depth;
        const offsetY = reduced ? 0 : -mouseY * 10 * s.depth;
        ctx.arc(s.x + offsetX, s.y + offsetY, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden pointer-events-none select-none" style={{ zIndex: 0, backgroundColor: '#030507' }}>
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_15%_20%,rgba(6,182,212,0.05)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_80%,rgba(59,130,246,0.04)_0%,transparent_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.45)_100%)]" />
    </div>
  );
};

export default BackgroundSpace;
