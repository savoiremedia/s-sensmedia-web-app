/**
 * Fixed sticker-ink palette shared across the blogs pages, matching the
 * contact redesign: teal (site primary), sunshine yellow, coral. Cycled
 * by index so chips/thumbnails alternate between the three inks.
 */
export const INK_STYLES = [
  "bg-primary text-primary-foreground",
  "bg-[#FFD84D] text-[#132B3F]",
  "bg-[#FF8A5C] text-white",
] as const;
