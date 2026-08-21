// @ts-nocheck
/* eslint-disable */
"use client";

import { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "pointer" | "view" | "drag" | "hidden">("default");
  const [cursorText, setCursorText] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect touch device or reduced motion
    const touchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (touchDevice || prefersReducedMotion) {
      setIsTouch(true);
      return;
    }

    setIsTouch(false);
    document.body.classList.add("has-custom-cursor");

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      if (cursorTarget) {
        const type = cursorTarget.getAttribute("data-cursor");
        if (type === "view") {
          setCursorType("view");
          setCursorText(cursorTarget.getAttribute("data-cursor-text") || "VIEW");
          return;
        }
        if (type === "drag") {
          setCursorType("drag");
          setCursorText("DRAG");
          return;
        }
        if (type === "pointer") {
          setCursorType("pointer");
          setCursorText("");
          return;
        }
      }

      const interactive = target.closest("a, button, [role='button'], input, textarea, select, label");
      if (interactive) {
        setCursorType("pointer");
        setCursorText("");
      } else {
        setCursorType("default");
        setCursorText("");
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouch || !isVisible) return null;

  return (
    <>
      {/* Main Cursor Follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center font-mono text-[10px] tracking-widest font-bold uppercase select-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.div
          animate={{
            width: cursorType === "view" ? 80 : cursorType === "drag" ? 64 : cursorType === "pointer" ? 44 : 12,
            height: cursorType === "view" ? 80 : cursorType === "drag" ? 64 : cursorType === "pointer" ? 44 : 12,
            backgroundColor:
              cursorType === "view"
                ? "#C7FF35"
                : cursorType === "drag"
                ? "#6C8CFF"
                : cursorType === "pointer"
                ? "rgba(199, 255, 53, 0.15)"
                : "#C7FF35",
            borderColor:
              cursorType === "pointer"
                ? "rgba(199, 255, 53, 0.8)"
                : cursorType === "view" || cursorType === "drag"
                ? "rgba(199, 255, 53, 0)"
                : "rgba(199, 255, 53, 0.5)",
            borderWidth: cursorType === "pointer" ? 1.5 : 0,
            color: cursorType === "view" || cursorType === "drag" ? "#080808" : "#F2F0EA",
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="rounded-full flex items-center justify-center backdrop-blur-[1px] shadow-[0_0_20px_rgba(199,255,53,0.25)]"
        >
          {cursorText && (
            <span className="font-mono text-[11px] font-extrabold tracking-wider animate-pulse">
              {cursorText}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Tiny center pinpoint */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 w-1.5 h-1.5 rounded-full bg-white"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: cursorType === "default" ? 1 : 0,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
}


