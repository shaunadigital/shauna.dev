// Résumé content for /resume and the PDF built from it (public/shauna-arnold-resume.pdf).
// Source: jobs/resume/resume-anthropic092926/...design-systems.md (Shauna's designer
// framing, 2026-09-29). Only facts from her résumé files: never add a claim here that
// is not in master-resume.md. No em dashes.

export const resume = {
  name: 'Shauna Arnold',
  headline: 'Product designer + developer',
  focus: 'Design systems',
  location: 'Honolulu, Hawaiʻi · Open to remote and relocation',
  contact: [
    { label: 'hello@shauna.digital', href: 'mailto:hello@shauna.digital' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shaunaarnold/' },
    { label: 'shauna.dev', href: 'https://shauna.dev' },
    { label: 'shauna.digital', href: 'https://shauna.digital' },
  ],
  summary: [
    'Product designer who builds the system and ships the product on top of it. I have spent my career making experiences consistent at scale: first seven years of retail brand work for Nike and Apple, including a $10M+ yearly portfolio of Nike retail projects and the brand guidelines Nike and its partners used across North America: a design system before I wrote software.',
    'Now I design and build production apps end to end for nonprofits and small businesses, each on a tokenized design system I created and maintain: color, type, spacing, icons, and components, landed in code alongside the screens that use them. I design in Claude Design and build in React, TypeScript, and Tailwind with Claude Code as my daily partner.',
  ],
  bring: [
    ['Design systems, foundations to components', 'tokens, theming, shared components, and a single-source rule for every vocabulary that appears on more than one screen.'],
    ['Accessibility built in', 'accent colors chosen so small text holds WCAG AA contrast, and motion that respects reduced-motion settings.'],
    ['Evals and automated checks for UI quality', 'build checks for contrast, tokens, button language, labels, and motion; an eval of fresh Claude builds, from single components to 120 pages of a product app, that measures whether Claude uses the system correctly; and an audit script that drove one app’s design debt down batch by batch.'],
    ['Icons and art direction', 'one original icon set drawn to work as map pins and in the filters and lists beside them; brand art direction built into shared components instead of one-off pages.'],
    ['Design in code', 'prototypes built with Claude Code, and each system change ships in the same release as the screen that needed it.'],
  ],
  work: {
    org: 'Shauna Digital',
    role: 'Founder, Product Designer and Developer',
    when: '2017 – Present',
    where: 'Hawaiʻi (remote)',
    intro: 'Design, build, and ship web products for small businesses and nonprofits, owning discovery, design, architecture, code, deployment, and support with no handoffs.',
    projects: [
      {
        name: 'Rescue operations platform',
        href: 'https://shauna.digital/projects/rescue-platform/',
        text: 'for a 501(c)(3) animal rescue: a public website, an admin app in production use and a foster-facing mobile app in a pilot, all on one tokenized design system.',
        points: [
          'Ran a measured UI audit of the admin app and fixed it in batches: cut hardcoded hex colors in components from 304 to 80, drove undefined (“ghost”) classes and tokens to zero, and converted hundreds of inline styles to system classes, re-measuring after every batch.',
          'Rolled a full visual redesign across the foster app in seven rounds behind an opt-in switch: new tokens lived beside the old ones, each screen opted in when it was ready, and no untouched screen moved.',
          'Replaced two bands of desktop navigation with one top bar after comparing alternatives in Claude Design, matching the phone’s bottom-nav grammar so the pattern reads the same on every device.',
          'Locked a rule after finding the same field labeled three different ways on three screens: any vocabulary used on more than one surface is one exported source, never a hand-typed copy.',
        ],
      },
      {
        name: 'HI Dog Maps',
        href: 'https://hawaiidogmap.com',
        text: '(hawaiidogmap.com): an interactive map of dog-friendly places across four Hawaiian islands. Recolored an open vector map style to the brand palette, and designed one set of category line icons (paw, tree, waves, mountain, utensils) shared by map pins, filters, and the list view.',
      },
      {
        name: 'Hawaiʻi 311',
        href: 'https://hawaii311.org',
        text: '(hawaii311.org): a permanent public archive and live map of Oʻahu’s 311 service requests, which the city’s own feed drops after 14 days. A twice-daily Python collector, a git-versioned archive, a self-hosted vector basemap, and tested privacy rules that keep report descriptions private and place any report about a person at block level.',
      },
      {
        name: 'shauna.dev',
        href: 'https://shauna.dev',
        text: ': this portfolio is itself a working design system. One token file generates every color, type, space, and motion value; a written rule set guides every change; and an automated check fails the build if text contrast, tokens, button language, alt text, or motion drift. I test it on fresh Claude Code sessions: on 12 screens the rules had never seen, my system held Claude to 3 or 4 button styles, where a standard DESIGN.md produced 26 to 35. Every rule came from a failed test.',
      },
      {
        name: 'Commercial Shopify theme system',
        text: '(in development): 76 configurable sections and 34 composable blocks designed as one component vocabulary, so non-developers assemble on-brand pages in any combination.',
      },
      {
        name: 'Aloha Animal Outreach website redesign',
        text: '(Astro, Tailwind): art direction built from the organization’s brand guidelines, with an original hand-painted background style, a signature headline highlight, and photo treatments applied through shared components. Condensed 12 pages to 6.',
      },
      {
        name: 'AAO Outreach App',
        text: ': a phone-first field app for a volunteer nonprofit serving houseless pet owners on Oʻahu, redesigned around one core workflow and released to production in phases.',
      },
    ],
  },
  earlier: [
    {
      org: 'Nike, Inc.',
      role: 'Project Specialist, Retail Brand Marketing',
      when: 'January 2008 – October 2014',
      where: 'Portland, OR',
      note: 'Contracted to Nike Retail Brand Marketing; converted to full-time Nike employee in 2010.',
      intro: 'Central program lead for complex retail brand, construction, and experiential initiatives across North America: flagship stores, premium wholesale partners, and major sporting events.',
      points: [
        'Managed a $10M+ annual portfolio supporting 5,000+ retail locations',
        'Delivered the largest regional shop-in-shop rollout: 1,500+ environments, 100,000+ sq ft, contributing to a documented 36% sales increase',
        'Led the Macy’s Herald Square refresh credited with a 38% YoY sales increase',
        'Won NABO’s “Reffie” award for the UT Austin Gregory Gym “Victory” shop',
        'Executed the $1.3M World Basketball Festival double-decker activation and activations for the Nike Women’s Marathon, MLB All-Star Game, and Super Bowl',
        'Assisted in the production and management of Nike’s comprehensive Retail Brand Marketing Guidelines, the execution standard across North America, and adapted them into standards for my accounts: NFL, college, running stores, Nordstrom, Macy’s, and events such as the New York and Boston marathons.',
        'Ran quarterly three-day “train the trainer” events at Nike WHQ for 200+ brand ambassadors and managers from every North American region, who then trained their own regions to our standards',
        'Led the customization of a Salesforce system tracking every Nike retail and partner space',
      ],
    },
    {
      org: 'Apple',
      role: '2D/3D Producer, Marketing Operations',
      when: 'June 2016 – December 2016',
      where: 'North America',
      points: [
        'Directed retail brand initiatives from creative development through production and field installation for Apple Stores, Target, Best Buy, and Amazon.',
      ],
    },
  ],
  board: {
    org: 'Aloha Animal Outreach',
    role: 'Board Member',
    text: 'Technology and financial leadership for a 501(c)(3) serving underserved pet owners across Oʻahu. Designed and built the organization’s field app and website.',
  },
  // 2026-10-24 (Shauna): no degree. Coursework at PCC, then self-taught, which has kept her current.
  education: 'Web Development & Design coursework, Portland Community College. Self-taught since, which keeps my skills current.',
  skills: [
    ['Design', 'Design Systems, Design Tokens and Theming, Iconography, Accessibility (WCAG AA), Claude Design, Figma, Prototyping, Adobe Creative Suite'],
    ['Build', 'Claude Code, React, TypeScript, Tailwind CSS, CSS Architecture, Astro, Next.js, MapLibre GL, Supabase, Vercel, Git'],
  ],
};
