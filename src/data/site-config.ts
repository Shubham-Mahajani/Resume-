export type PlaceholderKind =
  | "portrait"
  | "uxterps"
  | "speakaboo"
  | "designwork"
  | "gemini"
  | "travel"
  | "superreply"
  | "flexd";

export interface CursorSegment {
  text: string;
  weight?: "regular" | "semibold" | "bold";
}

export interface CardCursorContent {
  title: string;
  meta: string;
  headerWidth: number;
  headerFontSize: 10 | 11;
  metaFontSize?: 10 | 11;
  segments: CursorSegment[];
}

export interface OrbitalCardConfig {
  id: string;
  spokeAngle: number;
  aspectRatio: "1:1" | "4:5" | "1118x1424";
  placeholderKind: PlaceholderKind;
  href?: string;
  openInNewTab?: boolean;
  topSlotRadius?: number;
  bgColor?: string;
  invertTopInner?: boolean;
  cursor: CardCursorContent;
}

export const SITE_CONFIG = {
  meta: {
    title: "Tanuja Shastri",
    description:
      "A UX designer who loves turning messy ideas into clean systems, and adding a bit of fun along the way. This is the best of what I've been designing lately, from full product work to tiny visual experiments.",
  },
  header: {
    brandName: "TANUJA SHASTRI",
    brandHref: "https://tanujashastri.com/",
    pillLabel: "Experimental",
    pillHref: "https://tanujashastri.com/",
    timeZone: "America/Los_Angeles",
    timeZoneLabel: "PST",
    flickerColons: true,
    initialClockPlaceholder: "02:49:48",
  },
  explorePrompt: {
    prefix: "Click to ",
    emphasis: "explore",
    suffix: "!",
  },
  designWorkCard: {
    name: "tanuja",
    subtitlePrefix: "work:",
    subtitleEmphasis: "Design things",
  },
  bottomNav: {
    resume: {
      label: "Resume",
      href: "https://drive.google.com/file/d/1eWHBKlK-YG7Zrb1_pyew1K4lBvD-UejD/view?usp=sharing",
    },
    back: {
      label: "Back",
      href: "https://tanujashastri.com/",
    },
    menuItems: [
      { label: "Work", href: "https://tanujashastri.com/#projects" },
      { label: "Side Quests", href: "https://tanujashastri.com/play" },
      { label: "About", href: "https://tanujashastri.com/about" },
    ],
    menuButtonLabel: "Menu",
  },
  orbitalCards: [
    {
      id: "about",
      spokeAngle: 0,
      aspectRatio: "1118x1424",
      placeholderKind: "portrait",
      href: "https://tanujashastri.com/about",
      openInNewTab: true,
      cursor: {
        title: "About",
        meta: "Designing since 2020",
        headerWidth: 229,
        headerFontSize: 11,
        segments: [
          {
            text: "Hey I'm Tanuja, product designer with a dev background. I've shipped everything from consumer apps, B2B dashboards to fitness apps to assistive tech. \n\nProbably someone you’d find working from slightly unusual places, at house parties, airports, or on a bench by a pretty beach!",
          },
        ],
      },
    },
    {
      id: "uxterps",
      spokeAngle: 22.5,
      aspectRatio: "1:1",
      placeholderKind: "uxterps",
      topSlotRadius: 20,
      cursor: {
        title: "UXterps",
        meta: "2024-2025",
        headerWidth: 229,
        headerFontSize: 11,
        segments: [
          { text: "After a year as the treasurer for " },
          { text: "UMD’s iSchool design club, UXTerps", weight: "semibold" },
          { text: ", I’m now leading its full rebrand as one of its " },
          { text: "branding designer", weight: "semibold" },
          {
            text: "s. I’m building a new visual identity, direction, and scalable brand kit, and it’s already led to some really fun, high-energy outputs.",
          },
        ],
      },
    },
    {
      id: "speakaboo",
      spokeAngle: 45,
      aspectRatio: "1:1",
      placeholderKind: "speakaboo",
      href: "https://www.figma.com/design/AHFL1ssWhSUBOxCyoB38TT/User-Research-Methods-Project---Tanuja?node-id=229-4&t=kIjgDWwzLPxtByTX-1",
      openInNewTab: true,
      cursor: {
        title: "Speakaboo",
        meta: "Spring 2025",
        headerWidth: 229,
        headerFontSize: 11,
        segments: [
          {
            text: "Speakaboo was where I  got my hands dirty with research for the first time. Building a voice-driven tool for blind and low-vision users ",
          },
          {
            text: "helped me shift from visual-first thinking to designing with clarity, context, and people at the center.",
            weight: "semibold",
          },
        ],
      },
    },
    {
      id: "travel",
      spokeAngle: 67.5,
      aspectRatio: "1:1",
      placeholderKind: "travel",
      href: "https://tanujashastri.com/about",
      openInNewTab: true,
      cursor: {
        title: "Travel",
        meta: "",
        headerWidth: 229,
        headerFontSize: 11,
        metaFontSize: 10,
        segments: [
          {
            text: "I grew up without much travel, so now I take every chance to ",
          },
          {
            text: "explore the world with my adult money",
            weight: "semibold",
          },
          {
            text: ". I love roaming new cities, climbing mountains, trying new food, and soaking in different cultures.",
          },
        ],
      },
    },
    {
      id: "gemini",
      spokeAngle: 90,
      aspectRatio: "1:1",
      placeholderKind: "gemini",
      href: "https://tanujashastri.com/gemini",
      openInNewTab: true,
      bgColor: "#040404",
      cursor: {
        title: "Gemini in Docs",
        meta: "Feb 2026",
        headerWidth: 229,
        headerFontSize: 11,
        segments: [
          {
            text: "Switching to a chat panel every time I wanted to reword a sentence on mobile felt like overkill, so I designed a fix. ",
            weight: "bold",
          },
          {
            text: "Turns out, AI help works better when it shows up in the moment, not when you go looking for it.",
            weight: "semibold",
          },
        ],
      },
    },
    {
      id: "design-work",
      spokeAngle: -67.5,
      aspectRatio: "4:5",
      placeholderKind: "designwork",
      href: "https://drive.google.com/file/d/1_cnZYBT8CtUdBlztv391svmrUnannn2i/view?usp=sharing",
      openInNewTab: true,
      cursor: {
        title: "Resume",
        meta: "",
        headerWidth: 94,
        headerFontSize: 11,
        segments: [
          { text: "click", weight: "semibold" },
          { text: " to view." },
        ],
      },
    },
    {
      id: "superreply",
      spokeAngle: -45,
      aspectRatio: "1:1",
      placeholderKind: "superreply",
      href: "https://tanujashastri.com/superreply",
      openInNewTab: true,
      invertTopInner: true,
      cursor: {
        title: "Superreply",
        meta: "2024",
        headerWidth: 229,
        headerFontSize: 10,
        segments: [
          { text: "SuperReply is a DM automation tool for creators, and I " },
          {
            text: "worked on the  product design in a tight 6-week timeline",
            weight: "semibold",
          },
          {
            text: ". Flows, structure, visuals, all built to feel simple and scalable. The MVP quickly grew to 100+ creators.",
          },
        ],
      },
    },
    {
      id: "flexd",
      spokeAngle: -22.5,
      aspectRatio: "1:1",
      placeholderKind: "flexd",
      href: "https://tanujashastri.com/flex-d",
      openInNewTab: true,
      cursor: {
        title: "Flex'd",
        meta: "Spring 2025",
        headerWidth: 236,
        headerFontSize: 11,
        segments: [
          { text: "Flex’d is my " },
          { text: "“let’s go wild”", weight: "semibold" },
          {
            text: " visual design project, a mascot-powered fitness concept I co-led in class. It’s brutalist, bold, and proudly not subtle. Easily the most experimental, personality-driven thing in my portfolio.",
          },
        ],
      },
    },
  ] satisfies OrbitalCardConfig[],
} as const;
