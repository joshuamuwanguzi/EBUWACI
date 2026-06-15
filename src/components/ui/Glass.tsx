import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ReactNode, useRef, MouseEvent } from "react";
import { cn } from "../../utils/cn";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function MagneticButton({ children, className = "", onClick, variant = "primary", href, type = "button", disabled }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement & HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 });

  const handleMove = (e: MouseEvent) => {
    if (!ref.current || disabled) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    x.set((e.clientX - cx) * 0.25);
    y.set((e.clientY - cy) * 0.25);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  const variants: Record<string, string> = {
    primary: "bg-gradient-to-br from-violet-600 via-fuchsia-600 to-cyan-500 text-white shadow-[0_20px_60px_-20px_rgba(139,92,246,0.6)]",
    secondary: "glass-card text-[var(--text)] hover:border-violet-400/40",
    ghost: "text-[var(--text)] hover:bg-white/5",
  };

  const inner = (
    <motion.span style={{ x: sx, y: sy }} className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </motion.span>
  );

  const baseClass = cn(
    "btn-glow relative inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 will-change-transform select-none",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60",
    variants[variant],
    disabled && "opacity-50 pointer-events-none",
    className
  );

  if (href) {
    return (
      <motion.a
        ref={ref as any}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className={baseClass}
        whileTap={{ scale: 0.97 }}
      >
        {inner}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as any}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={baseClass}
      whileTap={{ scale: 0.97 }}
      disabled={disabled}
    >
      {inner}
    </motion.button>
  );
}

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  tilt?: boolean;
  id?: string;
}

export function GlassCard({ children, className = "", hover = true, tilt = false, id }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 });
  const sry = useSpring(ry, { stiffness: 150, damping: 18 });
  const transform = useTransform([srx, sry], ([x, y]) => `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`);

  const handleMove = (e: MouseEvent) => {
    if (!tilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const handleLeave = () => { rx.set(0); ry.set(0); };

  return (
    <motion.div
      ref={ref}
      id={id}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={tilt ? { transform } : undefined}
      whileHover={hover ? { y: -4, transition: { duration: 0.3 } } : undefined}
      className={cn("glass-card p-6 md:p-8 group", className)}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
