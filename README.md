This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Reduced-motion verification

Run `node --test tests/*.test.mjs` for preference-subscription, component-state,
and Motion-configuration regression checks. These tests mock browser APIs and
Motion; they do not verify pixel placement, focus behavior, or actual playback.

For browser verification, start the site with `npm run dev`. Compare the same
browser, viewport, scroll position, and UI state against the base version:

1. With reduced motion **off**, compare `/`, `/projects`, and `/musicskills` at
   desktop and mobile widths. Layout, image placement, timing, and interactions
   should match the base version. Include the open menu, different carousel
   selections, project details, and expanded music sections.
2. Enable the browser's `prefers-reduced-motion: reduce` emulation or the operating
   system's reduced-motion setting. Reload each page. Content should be readable
   without entrance animations; menu and carousel changes should be immediate.
   Card positions, image sizes, and responsive layout should remain intact.
3. Toggle the preference while a menu or project is open, an instrument is
   selected, albums are expanded, and the contact form contains text. State should
   survive; check keyboard navigation, Escape, and focus restoration.
4. Play project demos, seek/pause, switch back to mockups, and navigate between
   projects. Reduced motion should not disable user-triggered playback. Verify
   that a failed video request still shows the existing recovery action.
5. Check music selection, Show More/Less, album arrows, and section scrolling.
   Verify contact success/error states using a mocked `/api/contact` response;
   do not send real messages during regression testing.
6. Check with WebGL unavailable: existing static backgrounds should remain behind
   usable foreground content. Record browser/version, viewport, preference, and
   results; missing browser evidence must be reported as unverified.
