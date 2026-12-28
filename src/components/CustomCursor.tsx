"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { CardCursorContent } from "@/data/site-config";

interface CustomCursorProps {
  activeCard: CardCursorContent | null;
}

const CURSOR_SPRING = {
  stiffness: 128,
  damping: 28,
  mass: 1.9,
};

export function CustomCursor({ activeCard }: CustomCursorProps) {
  const [visible, setVisible] = useState(false);
  const [overNav, setOverNav] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const springX = useSpring(rawX, CURSOR_SPRING);
  const springY = useSpring(rawY, CURSOR_SPRING);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setOverNav(Boolean(target?.closest("[data-hide-custom-cursor='true']")));
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
      setOverNav(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [rawX, rawY]);

  if (!visible) return null;

  const isHiddenOverNav = overNav && !activeCard;
  const isExpanded = activeCard !== null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50"
      style={{
        x: springX,
        y: springY,
        opacity: isHiddenOverNav ? 0 : 1,
        mixBlendMode: "difference",
      }}
    >
      <motion.div
        layout
        transition={{ type: "spring", ...CURSOR_SPRING }}
        style={{
          transform: isExpanded
            ? "translate(calc(-50% + 60px), 60px)"
            : "translate(-50%, -50%)",
          backgroundColor: isExpanded ? "#262626" : "#f5f5f5",
        }}
        className={
          isExpanded
            ? "flex h-min w-min flex-col items-start gap-[54px] overflow-clip p-[16px]"
            : "h-[25px] w-[25px]"
        }
      >
        {activeCard ? (
          <>
            <div
              className="flex h-[12px] flex-row items-center justify-between"
              style={{ width: activeCard.headerWidth }}
            >
              <span
                className="font-[family-name:var(--font-geist-mono),monospace] font-light leading-none tracking-[-0.05em] text-[#969696]"
                style={{ fontSize: activeCard.headerFontSize }}
              >
                {activeCard.title}
              </span>
              <span
                className="font-[family-name:var(--font-geist-mono),monospace] font-light leading-none tracking-[-0.05em] text-[#969696]"
                style={{
                  fontSize:
                    activeCard.metaFontSize ?? activeCard.headerFontSize,
                }}
              >
                {activeCard.meta}
              </span>
            </div>

            <p className="m-0 self-stretch whitespace-pre-line font-[family-name:var(--font-plus-jakarta),sans-serif] text-[14px] font-light leading-[1.1em] tracking-[0.02em] text-[#fafafa]">
              {activeCard.segments.map((seg, idx) => {
                const weight =
                  seg.weight === "bold"
                    ? 700
                    : seg.weight === "semibold"
                      ? 600
                      : 300;
                return (
                  <span key={idx} style={{ fontWeight: weight }}>
                    {seg.text}
                  </span>
                );
              })}
            </p>
          </>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
