"use client";

import { motion } from "framer-motion";
import { SITE_CONFIG, type PlaceholderKind } from "@/data/site-config";

interface PlaceholderCardProps {
  kind: PlaceholderKind;
  aspectRatio: "1:1" | "4:5" | "1118x1424";
  bgColor?: string;
}

export function PlaceholderCard({
  kind,
  aspectRatio,
  bgColor,
}: PlaceholderCardProps) {
  switch (kind) {
    case "portrait":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="relative h-full w-full overflow-hidden bg-[#b5b0a6]"
        >
          {/* Matches 1118x1424 natural ratio cropped cleanly inside 120x120 */}
          <div
            className="absolute -left-[2px] -right-[3px] -top-[21px] w-[125px] bg-[#b5b0a6]"
            style={{ aspectRatio: "1118 / 1424" }}
          >
            <svg
              viewBox="0 0 1118 1424"
              className="h-full w-full object-cover"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="brickBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#cfc9be" />
                  <stop offset="55%" stopColor="#b2aba0" />
                  <stop offset="100%" stopColor="#8d867b" />
                </linearGradient>
                <linearGradient id="scarfGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f3efe6" />
                  <stop offset="60%" stopColor="#dfd8cc" />
                  <stop offset="100%" stopColor="#b6b9be" />
                </linearGradient>
              </defs>
              <rect width="1118" height="1424" fill="url(#brickBg)" />
              <g stroke="#9b9488" strokeOpacity="0.35" strokeWidth="4">
                <line x1="0" y1="220" x2="1118" y2="220" />
                <line x1="0" y1="420" x2="1118" y2="420" />
                <line x1="0" y1="620" x2="1118" y2="620" />
                <line x1="0" y1="820" x2="1118" y2="820" />
                <line x1="0" y1="1020" x2="1118" y2="1020" />
                <line x1="0" y1="1220" x2="1118" y2="1220" />
              </g>
              <ellipse cx="559" cy="435" rx="190" ry="230" fill="#222123" />
              <circle cx="559" cy="430" r="128" fill="#cbb19c" />
              <path
                d="M425 405 C425 270 693 270 693 405 C693 330 620 295 559 295 C498 295 425 330 425 405 Z"
                fill="#1d1c1e"
              />
              <path
                d="M270 1424 C270 900 350 700 559 700 C768 700 848 900 848 1424 Z"
                fill="#292727"
              />
              <path
                d="M415 685 C475 645 645 645 705 685 L760 1290 L615 1350 L565 890 L510 1350 L375 1290 Z"
                fill="url(#scarfGrad)"
              />
            </svg>
          </div>
        </div>
      );

    case "uxterps":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="flex h-full w-full items-center justify-center bg-transparent p-0"
          style={{ aspectRatio: "1 / 1" }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            aria-hidden="true"
          >
            <g transform="rotate(24 60 60)">
              <text
                x="62"
                y="46"
                textAnchor="middle"
                fill="#f5f5f5"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontWeight="700"
                fontSize="38"
                letterSpacing="-2"
              >
                ux
              </text>
              <text
                x="55"
                y="84"
                textAnchor="middle"
                fill="#f5f5f5"
                fontFamily="var(--font-apple-garamond), Georgia, serif"
                fontStyle="italic"
                fontSize="46"
                letterSpacing="-1.6"
              >
                terps
              </text>
              <circle cx="101" cy="83" r="5" fill="#ec4899" />
            </g>
          </svg>
        </div>
      );

    case "speakaboo":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="relative flex h-[102%] w-[102%] items-center justify-center overflow-hidden bg-[#686eb7]"
          style={{ aspectRatio: "1 / 1" }}
        >
          <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[14px] bg-[#1a1c3b] shadow-sm">
            <div className="flex items-center gap-[5px]">
              <motion.span
                animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.15, 0.9] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-[5px] w-[5px] rounded-full bg-[#b9beff]"
              />
              <motion.span
                animate={{ scaleY: [0.65, 1, 0.65] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-[22px] w-[4px] rounded-full bg-gradient-to-b from-[#d5d8ff] to-[#6366f1]"
              />
              <motion.span
                animate={{ scaleY: [1, 0.55, 1] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.25,
                }}
                className="h-[14px] w-[4px] rounded-full bg-gradient-to-b from-[#a5b4fc] to-[#4f46e5]"
              />
            </div>
          </div>
        </div>
      );

    case "designwork":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="flex h-full w-full items-center justify-center overflow-hidden bg-[#1710e6]"
        >
          {/* Natural 4:5 (1080x1350) proportion cropped inside 120x120 */}
          <div
            className="flex w-full flex-col justify-between bg-[#1710e6] p-[12px] text-[#f5f5f5]"
            style={{ aspectRatio: "4 / 5" }}
          >
            <div className="mt-[6px] font-[family-name:var(--font-apple-garamond),serif] text-[24px] leading-[0.85] tracking-[-0.03em]">
              {SITE_CONFIG.designWorkCard.name}
            </div>
            <div className="my-auto flex flex-col gap-[1px]">
              <span className="font-[family-name:var(--font-geist-mono),monospace] text-[9px] tracking-[-0.02em] text-[#f5f5f5]/95">
                {SITE_CONFIG.designWorkCard.subtitlePrefix}
              </span>
              <span className="font-[family-name:var(--font-apple-garamond),serif] text-[13px] italic leading-none text-[#f5f5f5]">
                {SITE_CONFIG.designWorkCard.subtitleEmphasis}
              </span>
            </div>
            <div className="mb-[6px] h-[16px] w-full rounded-[2px] bg-[#2a24f2]" />
          </div>
        </div>
      );

    case "gemini":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="relative flex h-full w-full items-center justify-center overflow-hidden"
          style={{ backgroundColor: bgColor ?? "#040404" }}
        >
          <div
            className="flex w-[120%] flex-none items-center justify-center"
            style={{ aspectRatio: "1 / 1" }}
          >
            <motion.span
              animate={{ opacity: [0.65, 1, 0.65] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="font-[family-name:var(--font-geist-mono),monospace] text-[7.5px] tracking-[0.04em] text-[#f5f5f5]/90"
            >
              reword
            </motion.span>
          </div>
        </div>
      );

    case "travel":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="flex h-full w-full items-center justify-center bg-transparent"
          style={{ aspectRatio: "1 / 1" }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            aria-hidden="true"
          >
            <g transform="rotate(-14 60 60)">
              <rect x="57" y="20" width="4" height="86" rx="2" fill="#9ca3af" />
              <path
                d="M28 24 L86 24 L96 34 L86 44 L28 44 Z"
                fill="#1d4ed8"
              />
              <text
                x="57"
                y="37"
                textAnchor="middle"
                fill="#f5f5f5"
                fontFamily="var(--font-geist-mono), monospace"
                fontSize="9.5"
                fontWeight="500"
              >
                NEXT
              </text>
              <path
                d="M92 50 L34 50 L24 60 L34 70 L92 70 Z"
                fill="#3b82f6"
              />
              <text
                x="60"
                y="63"
                textAnchor="middle"
                fill="#f5f5f5"
                fontFamily="var(--font-geist-mono), monospace"
                fontSize="8.5"
                fontWeight="500"
              >
                WHERE?
              </text>
            </g>
          </svg>
        </div>
      );

    case "superreply":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="flex h-full w-full items-center justify-center overflow-hidden bg-[#8d01ff]"
          style={{ aspectRatio: "1 / 1" }}
        >
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full"
            aria-hidden="true"
          >
            <g transform="rotate(-36 60 60)">
              <rect
                x="14"
                y="20"
                width="92"
                height="68"
                rx="4"
                fill="#141418"
              />
              <rect x="18" y="24" width="84" height="60" rx="2" fill="#ffffff" />
              <rect x="24" y="30" width="32" height="4" rx="1" fill="#8d01ff" />
              <rect x="24" y="39" width="22" height="12" rx="2" fill="#f3f4f6" />
              <rect x="49" y="39" width="22" height="12" rx="2" fill="#f3f4f6" />
              <rect x="74" y="39" width="22" height="12" rx="2" fill="#f3f4f6" />
              <path
                d="M24 79 L40 69 L58 73 L76 59 L96 63 L96 81 L24 81 Z"
                fill="#f5d0fe"
              />
              <rect x="8" y="88" width="104" height="5.5" rx="2" fill="#737380" />
            </g>
          </svg>
        </div>
      );

    case "flexd":
      return (
        <div
          data-aspect-ratio={aspectRatio}
          className="relative flex h-[102%] w-[102%] items-center justify-center overflow-hidden bg-[#6026ff]"
          style={{ aspectRatio: "1 / 1" }}
        >
          <span className="font-[family-name:var(--font-plus-jakarta),sans-serif] text-[30px] font-bold leading-none tracking-[-0.05em] text-[#fafafa]">
            Flex&apos;d
          </span>
          <motion.svg
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            width="22"
            height="22"
            viewBox="0 0 24 24"
            className="absolute right-[26px] top-[32px]"
            aria-hidden="true"
          >
            <g fill="#8cc651">
              <rect x="4" y="8" width="5" height="8" rx="1.5" />
              <rect x="15" y="8" width="5" height="8" rx="1.5" />
              <rect x="8" y="10.5" width="8" height="3" rx="1" />
            </g>
          </motion.svg>
        </div>
      );
  }
}
