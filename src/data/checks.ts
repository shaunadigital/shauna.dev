// The nine rules `npm run check:ui` enforces (scripts/check-ui.mjs prints the same lines).
// Shown on the System page.
export const checks = [
  'Text contrast stays at or above 4.5:1 in day and dusk, including interactive states',
  'Colour, typography, and spacing come from shared tokens',
  'The serif is only for headlines, never under 28px',
  'Buttons use consistent casing and language',
  'Images include alternative text and controls have accessible labels',
  'Motion follows one system and respects reduced-motion preferences',
  'Only links and buttons move on hover',
  'Phone screens use the one phone frame',
  'Buttons and controls are at least 44 x 44px',
];
