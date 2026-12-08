"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export function SmoothExperience() {
  const prefersReduced = useReducedMotion();
  const [cursorVisible, setCursorVisible] = useState(false);
  const [contracted, setContracted] = useState(false);
  const [suppressCursor, setSuppressCursor] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Custom #eb5939 pointer follower on fine-pointer desktop devices
  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      const isOverInputOrModal = Boolean(
        target?.closest('input, textarea, select, [contenteditable="true"], [role="dialog"]')
      );
      setSuppressCursor(isOverInputOrModal);
      const isContractTarget = Boolean(
        target?.closest('[data-cursor="contract"], a, button, input, select, textarea')
      );
      setContracted(isContractTarget);
    };

    const onLeave = () => setCursorVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <>
      {/* Precision Top Reading / Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-accent"
      />

      {/* Custom Magnetic Pointer Follower */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: cursorVisible && !suppressCursor ? 1 : 0,
          scale: contracted ? 0.38 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="h-6 w-6 rounded-full border border-accent/60 bg-accent/25 shadow-sm" />
      </motion.div>
    </>
  );
}
