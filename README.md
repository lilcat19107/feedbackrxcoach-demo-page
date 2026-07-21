# FeedbackRx Coach Demo Page

An accessible early-interest landing page that introduces FeedbackRx Coach through a simple four-step interactive walkthrough and directs visitors to a private feature-demo Q&A webinar.

## Features

- Four-step product walkthrough: Prepare, Record, Summarize, and Coach
- Light, bright FeedbackRx Coach visual system
- Responsive layout for desktop and mobile
- Keyboard-friendly controls, visible focus states, reduced-motion support, and WCAG-conscious contrast
- Plug-and-play webinar session selector

## Add webinar dates

Edit `app/webinar-sessions.ts` and add one object per session:

```ts
export const webinarSessions: WebinarSession[] = [
  {
    id: "2026-08-12-noon",
    label: "August 12, 2026 at 12:00 PM Eastern",
    registrationUrl: "https://your-registration-link.com",
  },
];
```

The dropdown and registration button update automatically. When the array is empty, the page shows a clear dates-coming-soon state.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Verification

```bash
npm run build
npm test
```

Built with React, Next.js, vinext, and TypeScript.
