/**
 * Single source of truth for identity + contact details.
 * Every section reads from here, so a link is only ever changed once.
 *
 * TODO: replace the three placeholder URLs below with your real ones.
 */
export const site = {
  name: "Mouad Ouaammou",
  role: "Software Engineer",
  location: "Khouribga, Morocco",
  email: "mouadouaammou@gmail.com",
  phone: "+212 682 833 677",

  /** TODO: e.g. https://github.com/mouadouaammou */
  github: "https://github.com/",
  /** TODO: e.g. https://www.linkedin.com/in/mouad-ouaammou */
  linkedin: "https://linkedin.com/",
  /**
   * TODO: replace with your real Google Meet room, e.g.
   * https://meet.google.com/abc-defg-hij
   * A "New meeting" > "Get a meeting link to share" in Google Calendar
   * or Google Meet gives you a reusable link — it's not booking a slot,
   * it just opens the call, so pair it with a message asking people to
   * suggest a time by email first.
   */
  googleMeet: "https://meet.google.com/",

  /** Used for metadata only. */
  url: "https://mouadouaammou.com",
} as const;

export const mailto = `mailto:${site.email}`;
