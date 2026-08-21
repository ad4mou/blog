export type Quote = {
  text: string;
  author: string;
  /** Date this quote was added to the site, in YYYY-MM-DD format. */
  date: string;
  /** Optional link to where the quote came from (an X post, a book page, a talk). */
  source?: string;
};

// Quotes are newest-first by date; same-day favorites keep their written order.
export const quotes: Quote[] = [
  {
    text: "Whenever you feel you could work more if you skipped the gym, don't listen.\n\nYour body needs exercise like your mind needs work. An unhealthy body clutters the mind. A cluttered mind kills productivity.",
    author: "Adam (@ad4mou)",
    date: "2026-08-21",
    source: "https://x.com/ad4mou/status/2054918351130935628",
  },
  {
    text: "The enemy of truth is motivated reasoning.",
    author: "Naval (@naval)",
    date: "2026-08-21",
    source: "https://x.com/naval/status/2054511429336601043",
  },
  {
    text: "You can hate showing up early, being consistent, doing what you said you’d do, keeping your word after it’s no longer convenient, and a hundred other things.\n\nYou can hate all of it.\n\nYou just have to hate losing, more.",
    author: "Alex Hormozi (@AlexHormozi)",
    date: "2026-08-21",
    source: "https://x.com/AlexHormozi/status/2064314618772848974",
  },
  {
    text: "We need to be reminded more than we need to be taught.",
    author: "Alex Hormozi (@AlexHormozi)",
    date: "2026-08-21",
    source: "https://x.com/AlexHormozi/status/2067389589208392090",
  },
  {
    text: "The problem with truth is, once you see it, you can’t unsee it.",
    author: "Naval (@naval)",
    date: "2026-08-21",
    source: "https://x.com/naval/status/2073737934851944481",
  },
  {
    text: "I overheard this line that was so powerful by Jimmy Carr I felt obligated to share it:\n\"Suicide doesn't make the pain go away. It just shifts it from you to everyone who loves you.\"\nWoof.",
    author: "Alex Hormozi (@AlexHormozi)",
    date: "2026-08-21",
    source: "https://x.com/AlexHormozi/status/2090520104287273124",
  },
].sort((a, b) => b.date.localeCompare(a.date));
