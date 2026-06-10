import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };
    resize();

    type Star = { x: number; y: number; z: number; r: number; twinkle: number; speed: number };
    const stars: Star[] = [];
    const numStars = Math.min(120, Math.floor((width * height) / 18000));
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random(),
        r: Math.random() * 1.4 + 0.3,
        twinkle: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.005,
      });
    }

    let scrollY = 0;
    let mouseX = width / 2;
    let mouseY = height / 2;

    const onScroll = () => { scrollY = window.scrollY; };
    const onMouse = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse);
    window.addEventListener("resize", resize);

    let time = 0;
    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === "dark";
      stars.forEach((s) => {
        s.twinkle += s.speed;
        const alpha = (Math.sin(s.twinkle) * 0.5 + 0.5) * (isDark ? 0.9 : 0.6);
        const parallax = scrollY * s.z * 0.15;
        const px = s.x + (mouseX - width / 2) * s.z * 0.01;
        const py = s.y - parallax + (mouseY - height / 2) * s.z * 0.01;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(180, 190, 255, ${alpha})`
          : `rgba(79, 70, 229, ${alpha * 0.7})`;
        ctx.fill();
        if (s.r > 1.2) {
          ctx.beginPath();
          ctx.arc(px, py, s.r * 3, 0, Math.PI * 2);
          const glow = ctx.createRadialGradient(px, py, 0, px, py, s.r * 3);
          glow.addColorStop(0, isDark ? `rgba(165, 180, 252, ${alpha * 0.3})` : `rgba(99, 102, 241, ${alpha * 0.2})`);
          glow.addColorStop(1, "transparent");
          ctx.fillStyle = glow;
          ctx.fill();
        }
      });

      // Shooting star occasionally
      if (isDark && time % 240 === 0 && Math.random() > 0.5) {
        const sx = Math.random() * width;
        const sy = Math.random() * height * 0.5;
        const grad = ctx.createLinearGradient(sx, sy, sx + 200, sy + 100);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(1, "rgba(180, 190, 255, 0.8)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 200, sy + 100);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <>
      <div className="aurora-bg" />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ mixBlendMode: theme === "dark" ? "screen" : "multiply" }}
      />
      <div className="noise-overlay" />
    </>
  );
}
