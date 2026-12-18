// The homepage pins (2026-10-20). Each item is a case study, a note or a project, and owns two
// enamel pins (public/images/pins/<name>.svg, copied from shauna.digital where they were drawn).
// No pin is used twice. Picking a pin up and letting go opens its card, which links to the item.
// Case studies and notes stay on shauna.dev; projects that only live on shauna.digital link there.
export type PinKind = 'Case study' | 'Note' | 'Project';

/** Dot colour on each pin's card, per kind (the accent, the live dot and shauna.digital's primary teal, 2026-10-24). */
export const PIN_KIND_COLOR: Record<PinKind, string> = {
  'Case study': '#1F6A75',
  'Note': '#E26D7E',
  'Project': '#2C8C99',
};

export type PinItem = {
  title: string;
  kind: PinKind;
  sector: string;
  line: string;
  href: string;
  cta: string;
  img?: string;
  alt?: string;
  pins: [string, string];
};

export const pinItems: PinItem[] = [
  { title: 'Testing Whether Claude Follows a Design System', kind: 'Case study', sector: 'Design systems', pins: ['cursor', 'bolt'],
    line: 'Every page passed its checks. The product still drifted, until the rules changed.',
    href: '/work/ai-design-systems/', cta: 'See the Case Study →', img: '/images/v2/eval/r2-chart.webp', alt: 'Line chart: button styles grow from 14 to 30 with a standard design file and stay at 6 to 7 with my system as Claude builds 24 to 120 pages' },
  { title: 'Rescue platform', kind: 'Case study', sector: 'Product UI', pins: ['dashboard', 'website'],
    line: 'Hard-coded colors cut from 304 to 80 across the admin and foster apps.',
    href: '/work/rescue-platform/', cta: 'See the Case Study →', img: '/images/v2/rescue-admin-dashboard-2026-10-18.webp', alt: 'Rescue admin dashboard' },
  { title: 'Aloha Animal Outreach', kind: 'Case study', sector: 'Web and mobile', pins: ['mobile-app', 'bowl'],
    line: 'A new website with giving one tap away, and an app that logs 500+ lbs of food a month.',
    href: '/work/outreach-app/', cta: 'See the Case Study →', img: '/images/v2/aao-website-after-2026-12.webp', alt: 'The Aloha Animal Outreach website home page' },
  { title: 'Retail Brand Programs', kind: 'Case study', sector: 'Brand', pins: ['shaka', 'sun'],
    line: 'A $10M+ yearly portfolio and the brand guidelines for Nike in North America.',
    href: '/work/retail-brand-programs/', cta: 'See the Case Study →', img: '/images/project-nike-4x3.jpg', alt: 'A Nike retail store build' },
  { title: 'How this site’s design system works', kind: 'Note', sector: 'Process', pins: ['s', 'plumeria'],
    line: 'Every value lives in one token file, and the build refuses to ship a page that breaks the rules.',
    href: '/blog/how-this-sites-design-system-works/', cta: 'Read the Post →' },
  { title: 'Design systems now have three readers', kind: 'Note', sector: 'Process', pins: ['coffee', 'paradise'],
    line: 'AI now reads your design system too, so the system needs one source of truth.',
    href: '/blog/design-systems-three-readers/', cta: 'Read the Post →' },
  { title: 'Hawaiʻi\'s Stray Dog Solution', kind: 'Note', sector: 'Community', pins: ['dog', 'honu'],
    line: 'Four countries tried. Only publicly funded sterilization at full scale worked.',
    href: '/blog/what-ends-stray-dog-problems-and-how-hawaii-could-do-it/', cta: 'Read the Post →' },
  { title: 'PetReady Hawaiʻi', kind: 'Project', sector: 'Web app', pins: ['web-app', 'carrier'],
    line: 'A dated plan for bringing a dog or cat to Hawaiʻi without quarantine.',
    href: 'https://petreadyhawaii.com', cta: 'Visit PetReady →' },
  { title: 'Midnights', kind: 'Project', sector: 'Games', pins: ['wave', 'hibiscus'],
    line: 'A small hub of browser games.',
    href: 'https://shauna.digital/games/', cta: 'Play the Games →' },
];

/** Pins that open the "Say hello" card instead of an item. One is picked for each drop. */
export const contactPins = ['lehua', 'ukulele', 'moon', 'leaf', 'game', 'automation', 'code', 'portal', 'chat'];
