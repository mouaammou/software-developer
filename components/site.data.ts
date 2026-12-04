/**
 * Single source of truth for identity + contact details.
 * Every section reads from here, so a link is only ever changed once.
 *
 * TODO: set `meetingUrl` once you have a real booking or call link.
 */
export const site = {
  name: "Mouad Ouaammou",
  role: "Software Engineer",
  location: "Khouribga, Morocco",
  email: "mouadouaammou@gmail.com",
  phone: "+212 682 833 677",

  github: "https://github.com/mouaammou/",
  linkedin: "https://www.linkedin.com/in/mouad-ouaammou-36a7b8175/",
  /**
   * Link for the "Book a call" button in Contact, e.g. a Cal.com page or a
   * reusable Google Meet room (https://meet.google.com/abc-defg-hij).
   * While this is null the call button is hidden and email is the primary
   * action, so the page never links to a placeholder.
   */
  meetingUrl: null as string | null,

  /** Used for metadata only. */
  url: "https://mouadouaammou.com",
} as const;

export const mailto = `mailto:${site.email}`;
