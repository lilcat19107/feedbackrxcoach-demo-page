export type WebinarSession = {
  id: string;
  label: string;
  registrationUrl: string;
};

// Plug-and-play schedule:
// Add each new webinar as one object below. The selector and button update automatically.
// Example:
// { id: "2026-08-12-noon", label: "August 12, 2026 at 12:00 PM Eastern", registrationUrl: "https://your-registration-link.com" },
export const webinarSessions: WebinarSession[] = [];
