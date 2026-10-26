
export const HOME_MEDIA = {
  showreel: {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=75",
    alt: "A team gathered around a table during a working session",
  },
  studio: {
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=75",
    alt: "People working together on laptops around a desk",
  },
  ribbonWords: ["STRATEGY", "CREATE", "DESIGN", "AMPLIFY", "GROW", "REPEAT"],
} as const;

/** Placeholders for the our-story page (our-story/_components). */
export const STORY_MEDIA = {
  founder: {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=75",
    alt: "Portrait of the studio founder",
  },
  /** Public asset (public/bg-1.webp) - chevron wallpaper for the dark band. */
  pattern: "/bg-1.webp",
} as const;
