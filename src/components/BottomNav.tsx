"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-config";

const MENU_SPRING_COLLAPSED = {
  type: "spring" as const,
  stiffness: 269,
  damping: 65,
  mass: 3.6,
};

const MENU_SPRING_OPEN = {
  type: "spring" as const,
  stiffness: 323,
  damping: 48,
  mass: 1.1,
};

function MenuNavItem({
  label,
  href,
  onClick,
  bgColor = "#262626",
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  bgColor?: string;
}) {
  const [hovered, setHovered] = useState(false);

  const sharedClass =
    "flex h-[40px] w-min cursor-pointer flex-col items-center justify-start gap-[10px] rounded-[2px] px-[20px] pb-0 no-underline select-none";
  const textClass =
    "m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-medium leading-none tracking-[-0.01em] text-[#f5f5f5]";

  if (!href) {
    return (
      <motion.button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={{ paddingTop: hovered ? 11 : 13 }}
        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
        className={`${sharedClass} border-0`}
        style={{ backgroundColor: bgColor }}
      >
        <p className={textClass}>{label}</p>
      </motion.button>
    );
  }

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="h-[40px]"
    >
      <Link
        href={href}
        className={sharedClass}
        style={{
          backgroundColor: bgColor,
          paddingTop: hovered ? 11 : 13,
          transition: "padding-top 180ms ease",
        }}
      >
        <p className={textClass}>{label}</p>
      </Link>
    </motion.div>
  );
}

export function BottomNav() {
  const [resumeHovered, setResumeHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { resume, back, menuItems, menuButtonLabel } = SITE_CONFIG.bottomNav;

  return (
    <div className="pointer-events-none fixed left-1/2 top-[95%] z-20 w-full -translate-x-1/2 -translate-y-1/2">
      <nav
        aria-label="Bottom navigation"
        className="flex w-full flex-row flex-nowrap items-center justify-end gap-[4px] overflow-clip px-[20px] py-0"
      >
        {/* Resume Pill */}
        <a
          href={resume.href}
          target={resume.href.startsWith("http") ? "_blank" : undefined}
          rel={resume.href.startsWith("http") ? "noopener noreferrer" : undefined}
          data-hide-custom-cursor="true"
          onMouseEnter={() => setResumeHovered(true)}
          onMouseLeave={() => setResumeHovered(false)}
          className="pointer-events-auto order-0 flex-none cursor-pointer overflow-hidden rounded-none no-underline"
        >
          <motion.span
            layout
            animate={{
              paddingRight: resumeHovered ? 16 : 24,
            }}
            transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
            className="relative flex h-[40px] w-max flex-row items-center justify-start gap-[10px] rounded-none bg-[#252525] pl-[24px] pr-[24px] pb-[1px] pt-0"
          >
            <p className="m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[13px] font-medium leading-none tracking-[-0.01em] text-[#f5f5f5]">
              {resume.label}
            </p>
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                width: resumeHovered ? 19 : 0,
                opacity: resumeHovered ? 1 : 0,
                marginLeft: resumeHovered ? 0 : -10,
              }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
              className="flex h-[11px] flex-none items-center overflow-hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 18.382 10.776"
                width="19"
                height="11"
                className="shrink-0 overflow-visible"
              >
                <path
                  d="M 0 5.388 L 7.664 5.388 M 7.198 5.338 C 9.832 6.041 12.425 7.52 12.79 10.776 M 7.198 5.338 C 9.832 4.648 12.425 3.195 12.79 0 M 18.382 5.338 C 15.748 6.041 13.155 7.52 12.79 10.776 M 18.382 5.338 C 15.748 4.648 13.155 3.195 12.79 0"
                  fill="transparent"
                  strokeWidth="0.86"
                  stroke="rgb(245, 245, 245)"
                  strokeLinecap="round"
                  strokeMiterlimit={10}
                />
              </svg>
            </motion.span>
          </motion.span>
        </a>

        {/* Back / Expandable Menu Container */}
        <motion.div
          layout
          data-hide-custom-cursor="true"
          transition={menuOpen ? MENU_SPRING_OPEN : MENU_SPRING_COLLAPSED}
          className="pointer-events-auto relative z-10 order-1 flex h-[40px] w-min flex-none flex-row items-center justify-center gap-[4px] overflow-hidden p-0"
        >
          {menuOpen ? (
            <>
              {menuItems.map((item) => (
                <MenuNavItem
                  key={item.label}
                  label={item.label}
                  href={item.href}
                />
              ))}
              <MenuNavItem
                label={menuButtonLabel}
                onClick={() => setMenuOpen(false)}
              />
            </>
          ) : (
            <>
              <Link
                href={back.href}
                className="relative z-[1] order-3 flex h-[40px] w-min flex-none cursor-pointer flex-col items-center justify-start gap-[10px] rounded-[2px] bg-[#1710e6] px-[20px] pb-0 pt-[13px] no-underline"
              >
                <p className="m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-medium leading-none tracking-[-0.01em] text-[#f5f5f5]">
                  {back.label}
                </p>
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
                className="absolute bottom-0 right-[-100px] top-0 z-[1] order-4 flex h-[40px] w-min cursor-pointer flex-col items-center justify-start gap-[10px] rounded-[2px] border-0 bg-[#262626] px-[20px] pb-0 pt-[13px]"
              >
                <p className="m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-medium leading-none tracking-[-0.01em] text-[#f5f5f5]">
                  {menuButtonLabel}
                </p>
              </button>
            </>
          )}
        </motion.div>
      </nav>
    </div>
  );
}
