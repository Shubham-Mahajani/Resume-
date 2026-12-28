"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/site-config";

function formatClock(
  timeZone: string,
  showColons: boolean,
  flickerColons: boolean
): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const hour = parts.find((p) => p.type === "hour")?.value ?? "00";
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const second = parts.find((p) => p.type === "second")?.value ?? "00";
  const sep = !flickerColons || showColons ? ":" : " ";

  return `${hour}${sep}${minute}${sep}${second}`;
}

export function TopNav() {
  const {
    brandName,
    brandHref,
    pillLabel,
    pillHref,
    timeZone,
    timeZoneLabel,
    flickerColons,
    initialClockPlaceholder,
  } = SITE_CONFIG.header;

  const [clockText, setClockText] = useState<string>(initialClockPlaceholder);

  useEffect(() => {
    let showColons = true;
    const tick = () => {
      setClockText(formatClock(timeZone, showColons, flickerColons));
      showColons = !showColons;
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone, flickerColons]);

  return (
    <header className="pointer-events-none fixed left-0 right-0 top-[20px] z-20 w-full">
      <nav
        aria-label="Primary navigation"
        className="flex w-full flex-row flex-nowrap items-center justify-between overflow-clip px-[20px]"
      >
        {/* Left: Brand / Name */}
        <Link
          href={brandHref}
          data-hide-custom-cursor="true"
          className="pointer-events-auto flex h-[40px] w-[220px] flex-none cursor-pointer flex-row items-start justify-start gap-[10px] self-stretch overflow-clip p-0 no-underline min-[1440px]:w-[250px]"
        >
          <p className="m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-normal uppercase leading-[1.2em] tracking-[0.06em] text-[#969696]">
            {brandName}
          </p>
        </Link>

        {/* Center: Experimental Toggle Pill */}
        <Link
          href={pillHref}
          data-hide-custom-cursor="true"
          className="pointer-events-auto flex h-[40px] w-[165px] flex-none cursor-pointer flex-col items-center justify-center overflow-clip no-underline"
        >
          <span className="flex h-[40px] w-[165px] flex-row items-center justify-end gap-0 overflow-hidden rounded-[2px] bg-[#1710e6] px-[6px] py-[4px]">
            <p className="m-0 min-w-0 flex-1 whitespace-pre-wrap break-words text-center font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-normal leading-[1.2em] tracking-[-0.03em] text-[#f5f5f5]">
              {pillLabel}
            </p>
            <span
              aria-hidden="true"
              className="aspect-square h-[30px] w-[30px] flex-none overflow-hidden rounded-[32px] border-[0.5px] border-[#8cc651] bg-[#8cc651]"
            />
          </span>
        </Link>

        {/* Right: Real-time PST Clock */}
        <div
          data-hide-custom-cursor="true"
          className="pointer-events-auto flex h-[40px] w-[220px] flex-none flex-row items-start justify-end gap-[24px] self-stretch p-0 min-[1440px]:w-[250px]"
        >
          <div className="flex h-min w-max flex-row items-center justify-center gap-[10px] overflow-visible">
            <span
              suppressHydrationWarning
              className="block whitespace-nowrap font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-normal leading-[1.2em] tracking-[0.05em] tabular-nums text-[#8cc651]"
            >
              {clockText}
            </span>
            <p className="m-0 whitespace-pre font-[family-name:var(--font-geist-mono),monospace] text-[14px] font-normal leading-[1.2em] tracking-[-0.03em] text-[#8cc651]">
              {timeZoneLabel}
            </p>
          </div>
        </div>
      </nav>
    </header>
  );
}
