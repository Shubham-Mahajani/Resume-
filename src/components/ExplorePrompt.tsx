import { SITE_CONFIG } from "@/data/site-config";

export function ExplorePrompt() {
  const { prefix, emphasis, suffix } = SITE_CONFIG.explorePrompt;

  return (
    <div className="pointer-events-none absolute left-0 top-0 z-[1] flex h-screen w-full flex-none flex-row items-center justify-center overflow-clip p-0">
      <div className="absolute bottom-[30px] left-1/2 z-[1] h-auto w-auto -translate-x-1/2 whitespace-pre">
        <p className="m-0 whitespace-pre text-center font-[family-name:var(--font-apple-garamond),serif] text-[24px] font-normal leading-[0.9em] tracking-[-0.02em] text-[#5b5b5b]">
          {prefix}
          <span className="italic">{emphasis}</span>
          {suffix}
        </p>
      </div>
    </div>
  );
}
