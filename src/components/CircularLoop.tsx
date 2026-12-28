"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import {
  SITE_CONFIG,
  type CardCursorContent,
  type OrbitalCardConfig,
} from "@/data/site-config";
import { PlaceholderCard } from "./PlaceholderCard";

interface CircularLoopProps {
  onCardHoverChange: (cursor: CardCursorContent | null) => void;
}

interface SlotItemProps {
  card: OrbitalCardConfig;
  isBottomSlot: boolean;
  onEnter: (cursor: CardCursorContent) => void;
  onLeave: () => void;
}

const DEGREES_PER_SECOND = 360 / 90; // 4 deg/sec clockwise
const PAUSED_DRIFT_PER_SECOND = -0.04; // Imperceptible CCW drift while hovered

function SlotItem({ card, isBottomSlot, onEnter, onLeave }: SlotItemProps) {
  const rotation = isBottomSlot ? 180 : 0;
  const borderRadius = !isBottomSlot && card.topSlotRadius ? card.topSlotRadius : 0;
  const baseClass =
    "relative flex h-[120px] w-[120px] flex-none items-center justify-center overflow-clip p-0 no-underline";

  const content = (
    <div
      className="flex h-full w-full items-center justify-center"
      style={
        !isBottomSlot && card.invertTopInner
          ? { transform: "rotate(180deg)" }
          : undefined
      }
    >
      <PlaceholderCard
        kind={card.placeholderKind}
        aspectRatio={card.aspectRatio}
        bgColor={card.bgColor}
      />
    </div>
  );

  const wrapperStyle: React.CSSProperties = {
    borderRadius,
    backgroundColor: card.bgColor,
    transform:
      !isBottomSlot && card.invertTopInner
        ? "rotate(180deg)"
        : rotation !== 0
          ? `rotate(${rotation}deg)`
          : undefined,
  };

  if (!card.href) {
    return (
      <div
        className={`${baseClass} cursor-pointer`}
        style={wrapperStyle}
        onMouseEnter={() => onEnter(card.cursor)}
        onMouseLeave={onLeave}
      >
        {content}
      </div>
    );
  }

  return (
    <a
      href={card.href}
      target={card.openInNewTab ? "_blank" : undefined}
      rel={card.openInNewTab ? "noopener noreferrer" : undefined}
      className={`${baseClass} cursor-pointer`}
      style={wrapperStyle}
      onMouseEnter={() => onEnter(card.cursor)}
      onMouseLeave={onLeave}
    >
      {content}
    </a>
  );
}

export function CircularLoop({ onCardHoverChange }: CircularLoopProps) {
  const isPausedRef = useRef(false);
  const rotate = useMotionValue(0);

  useAnimationFrame((_, deltaMs) => {
    const dt = Math.min(deltaMs, 100) / 1000;
    const rate = isPausedRef.current
      ? PAUSED_DRIFT_PER_SECOND
      : DEGREES_PER_SECOND;
    const next = rotate.get() + rate * dt;
    rotate.set(next >= 360 ? next - 360 : next < 0 ? next + 360 : next);
  });

  const handleEnter = (cursor: CardCursorContent) => {
    isPausedRef.current = true;
    onCardHoverChange(cursor);
  };

  const handleLeave = () => {
    isPausedRef.current = false;
    onCardHoverChange(null);
  };

  return (
    <section
      aria-label="Experimental work showcase"
      onMouseLeave={handleLeave}
      className="pointer-events-none relative z-10 flex h-screen w-full flex-none flex-col items-center justify-center overflow-clip pt-[250px]"
    >
      <div className="relative h-[800px] w-[1440px] flex-none">
        {/* Mount entrance animation matching Framer Circular Loop */}
        <motion.div
          initial={{ opacity: 0.6, scale: 0.6, x: 0, y: 350, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 }}
          transition={{
            type: "tween",
            delay: 0.1,
            duration: 0.6,
            ease: [0.44, 0, 0.56, 1],
          }}
          className="relative h-full w-full overflow-visible"
        >
          {/* 1640x1640 rotating orbital ring positioned below viewport */}
          <motion.div
            style={{ rotate }}
            className="absolute -bottom-[950px] -left-[100px] -right-[100px] z-0 h-[1640px] flex-none overflow-visible rounded-[2000px]"
          >
            {SITE_CONFIG.orbitalCards.map((card) => (
              <div
                key={card.id}
                className="pointer-events-none absolute top-0 left-[calc(50%-60px)] flex h-[1600px] w-[120px] flex-none flex-col items-center justify-between overflow-clip p-0"
                style={{ transform: `rotate(${card.spokeAngle}deg)` }}
              >
                <div className="pointer-events-auto">
                  <SlotItem
                    card={card}
                    isBottomSlot={false}
                    onEnter={handleEnter}
                    onLeave={handleLeave}
                  />
                </div>
                <div className="pointer-events-auto">
                  <SlotItem
                    card={card}
                    isBottomSlot={true}
                    onEnter={handleEnter}
                    onLeave={handleLeave}
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
