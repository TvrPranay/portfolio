import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";

type Color = "blue" | "coral" | "lime" | "yellow" | "violet";

const bgMap: Record<Color, string> = {
  blue: "bg-[color:var(--blue)]",
  coral: "bg-[color:var(--coral)]",
  lime: "bg-[color:var(--lime)]",
  yellow: "bg-[color:var(--yellow)]",
  violet: "bg-[color:var(--violet)]",
};

const shadowMap: Record<Color, string> = {
  blue: "brutalist-shadow-blue",
  coral: "brutalist-shadow-coral",
  lime: "brutalist-shadow-lime",
  yellow: "brutalist-shadow-yellow",
  violet: "brutalist-shadow-violet",
};

export function TiltCard({
  color,
  children,
  className = "",
}: {
  color: Color;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 20 });
  const sy = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative rounded-2xl brutalist-border ${bgMap[color]} ${shadowMap[color]} p-6 md:p-8 text-[color:var(--ink)] ${className}`}
    >
      <div style={{ transform: "translateZ(30px)" }}>{children}</div>
    </motion.div>
  );
}
