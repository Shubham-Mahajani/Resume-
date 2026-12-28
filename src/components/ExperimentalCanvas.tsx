"use client";

import { useState } from "react";
import type { CardCursorContent } from "@/data/site-config";
import { TopNav } from "./TopNav";
import { CircularLoop } from "./CircularLoop";
import { ExplorePrompt } from "./ExplorePrompt";
import { BottomNav } from "./BottomNav";
import { CustomCursor } from "./CustomCursor";

export function ExperimentalCanvas() {
  const [activeCard, setActiveCard] = useState<CardCursorContent | null>(null);

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-clip bg-[#151515] p-0">
      <TopNav />
      <ExplorePrompt />
      <CircularLoop onCardHoverChange={setActiveCard} />
      <BottomNav />
      <CustomCursor activeCard={activeCard} />
    </main>
  );
}
