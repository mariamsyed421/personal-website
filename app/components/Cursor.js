"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 1000, damping: 50, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 1000, damping: 50, mass: 0.5 });

  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [petals, setPetals] = useState([]);

  const last = useRef({ x: 0, y: 0 });
  const lastSpawn = useRef(0);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);

      // only drop petals when the mouse is moving fast
      const dist = Math.hypot(e.clientX - last.current.x, e.clientY - last.current.y);
      last.current = { x: e.clientX, y: e.clientY };
      const now = Date.now();

      if (dist > 15 && now - lastSpawn.current > 50) {
        lastSpawn.current = now;
        const petal = {
          id: now + Math.random(),
          x: e.clientX,
          y: e.clientY,
          drift: Math.random() * 80 - 40,
          spin: Math.random() * 360 - 180,
          size: 8 + Math.random() * 6,
        };
        setPetals((p) => [...p.slice(-20), petal]);
        setTimeout(() => {
          setPetals((p) => p.filter((q) => q.id !== petal.id));
        }, 1400);
      }
    };
    const over = (e) => setHovering(!!e.target.closest("a, button"));

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="pointer-events-none fixed top-0 left-0 z-50"
          initial={{ x: p.x, y: p.y, opacity: 0.9, rotate: 0, scale: 1 }}
          animate={{ x: p.x + p.drift, y: p.y + 70, opacity: 0, rotate: p.spin, scale: 0.6 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        >
          <svg width={p.size} height={p.size * 1.4} viewBox="0 0 10 14">
            <path d="M5 0 C9 4 9 10 5 14 C1 10 1 4 5 0Z" fill="#f5b3c3" />
          </svg>
        </motion.div>
      ))}

      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-pink-300/40 blur-md"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: hovering ? 64 : 28, height: hovering ? 64 : 28 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </>
  );
}