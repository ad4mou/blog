// Metadata for the four Mac apps. Facts (min macOS, chips) were read from the
// signed release builds, not guessed. Download URLs always point at each repo's
// latest GitHub release asset, so a new release is picked up with no code change.

export type AppMeta = {
  slug: string;
  name: string;
  /** One plain sentence on what it does. */
  tagline: string;
  icon: string;
  /** Main screenshot, or null when there isn't one yet (Sift). */
  shot: string | null;
  dmg: string;
  minMacOS: string;
  chips: string;
  github: string;
  /** YouTube link at this app's moment in the video. */
  video: string;
};

export const VIDEO = "https://www.youtube.com/watch?v=DuTKgf84VKg";

export const apps: AppMeta[] = [
  {
    slug: "flow",
    name: "Flow",
    tagline: "A faster way to play your Apple Music library, without opening the Music app.",
    icon: "/apps/flow-icon.webp",
    shot: "/apps/flow-home.webp",
    dmg: "https://github.com/ad4mou/flow/releases/latest/download/Flow.dmg",
    minMacOS: "15",
    chips: "Apple Silicon & Intel",
    github: "https://github.com/ad4mou/flow",
    video: "https://www.youtube.com/watch?v=DuTKgf84VKg&t=45s",
  },
  {
    slug: "sift",
    name: "Sift",
    tagline: "A keyboard-first email client that sorts every inbox you have with Claude.",
    icon: "/apps/sift-icon.webp",
    shot: "/apps/sift-shot.webp",
    dmg: "https://github.com/ad4mou/sift/releases/latest/download/Sift.dmg",
    minMacOS: "15",
    chips: "Apple Silicon & Intel",
    github: "https://github.com/ad4mou/sift",
    video: "https://www.youtube.com/watch?v=DuTKgf84VKg&t=93s",
  },
  {
    slug: "deck",
    name: "Deck",
    tagline: "A small glass dock that shows only the apps you choose, next to Apple's Dock.",
    icon: "/apps/deck-icon.webp",
    shot: "/apps/deck-shot.webp",
    dmg: "https://github.com/ad4mou/deck/releases/latest/download/Deck.dmg",
    minMacOS: "15",
    chips: "Apple Silicon & Intel",
    github: "https://github.com/ad4mou/deck",
    video: "https://www.youtube.com/watch?v=DuTKgf84VKg&t=162s",
  },
  {
    slug: "alttab4code",
    name: "AltTab4Code",
    tagline: "A window switcher for people who keep many Zed projects open at once.",
    icon: "/apps/alttab-icon.webp",
    shot: "/apps/alttab-zed.webp",
    dmg: "https://github.com/ad4mou/alttab4code/releases/latest/download/AltTab4Code.dmg",
    minMacOS: "12",
    chips: "Apple Silicon & Intel",
    github: "https://github.com/ad4mou/alttab4code",
    video: "https://www.youtube.com/watch?v=DuTKgf84VKg&t=186s",
  },
];

export function findApp(slug: string): AppMeta | undefined {
  return apps.find((a) => a.slug === slug);
}
