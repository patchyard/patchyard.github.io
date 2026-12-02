import type { PublicTestimonial, PublicWall, WallDisplay } from "@kindwall/shared";

/*
 * Sample testimonials for the demo wall on /kindwall/. They are written for the demo about Lumen
 * Notes, a note-taking app that doesn't exist; the page says so under the wall. No photos, so the
 * demo never loads an image from anywhere.
 */
const sample = (
  id: string,
  t: Pick<PublicTestimonial, "body" | "rating" | "authorName" | "date"> &
    Partial<PublicTestimonial>,
): PublicTestimonial => ({
  authorTitle: null,
  authorCompany: null,
  authorUrl: null,
  avatarUrl: null,
  video: null,
  origin: "form",
  source: null,
  sourceUrl: null,
  featured: false,
  ...t,
  id,
});

export const sampleTestimonials: PublicTestimonial[] = [
  sample("s1", {
    body: "We moved forty people's meeting notes into Lumen in an afternoon. Search actually finds things now, so nobody asks “where did we decide that?” in stand-up any more.",
    rating: 5,
    authorName: "Priya Raman",
    authorTitle: "Engineering manager",
    authorCompany: "Northfold",
    date: "2026-11-18T09:12:00.000Z",
    featured: true,
  }),
  sample("s2", {
    body: "The first notes app my whole team opened twice.",
    rating: 5,
    authorName: "Tomás Ibarra",
    authorTitle: "Founder",
    authorCompany: "Brightwater Studio",
    date: "2026-11-02T15:40:00.000Z",
  }),
  sample("s3", {
    body: "I write long research notes with tables, sketches and quotes from interviews. Lumen stays quick even at a few thousand pages, and offline mode got me through a week of patchy hotel wifi without losing a word. I'd like a better PDF export, but it's already the tool I open first every morning.",
    rating: 4,
    authorName: "Hannah Okafor",
    authorTitle: "UX researcher",
    authorCompany: "Fieldnote Labs",
    date: "2026-10-27T08:05:00.000Z",
  }),
  sample("s4", {
    body: "Our support team answers twice as fast since we moved our notes to Lumen.",
    rating: 5,
    authorName: "Ada Park",
    authorTitle: "Head of Support",
    authorCompany: "Fernhill",
    date: "2026-10-14T11:30:00.000Z",
  }),
  sample("s5", {
    body: "Linking notes together finally clicked for me. My course outlines point to the lessons, and the lessons point back.",
    rating: 5,
    authorName: "Daniel Weiss",
    authorTitle: "Course creator",
    date: "2026-09-30T17:20:00.000Z",
  }),
  sample("s6", {
    body: "Just wanted to say thank you. The shared notebooks carried us through launch week.",
    rating: 5,
    authorName: "Mei Lin",
    authorTitle: "Operations lead",
    authorCompany: "Kettle & Co.",
    origin: "import",
    source: "email",
    date: "2026-09-12T07:45:00.000Z",
  }),
  sample("s7", {
    body: "Clean, quick, and it stays out of the way. The keyboard shortcuts are worth learning.",
    rating: 4,
    authorName: "Ravi Shah",
    authorTitle: "Freelance developer",
    date: "2026-08-29T13:00:00.000Z",
  }),
  sample("s8", {
    body: "I went from three apps to one. My phone, laptop and tablet finally agree with each other.",
    rating: 5,
    authorName: "Lucía Romero",
    authorTitle: "Product designer",
    authorCompany: "Tidepool",
    date: "2026-08-03T10:10:00.000Z",
  }),
];

/** The wall's settings before the visitor changes anything. */
export const defaultDisplay: WallDisplay = {
  heading: "",
  layout: "masonry",
  theme: "light",
  columns: 3,
  font: "inherit",
  accentColor: "#5b3fd6",
  cardRadius: 14,
  cardShadow: true,
  truncateChars: 200,
  autoplaySeconds: 0,
  showAvatar: true,
  showAuthorTitle: true,
  showAuthorLink: false,
  showRating: true,
  showDate: true,
  showSource: true,
  showBranding: false,
  collectLinkLabel: "Share your experience",
  customCss: "",
};

/** The custom CSS the demo applies when "Custom CSS" is switched on. */
export const sampleCustomCss = `.kw-card {
  border-width: 0 0 0 4px;
  border-color: var(--kw-accent);
  border-radius: 4px;
}
.kw-name {
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.85em;
}`;

export function demoWall(display: WallDisplay): PublicWall {
  return {
    slug: "homepage",
    name: "Lumen Notes",
    display,
    collectUrl: null,
    space: { name: "Lumen Notes", logoUrl: null },
    testimonials: sampleTestimonials,
  };
}
