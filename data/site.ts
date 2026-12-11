export const siteConfig = {
  email: "360invo@gmail.com",
  phone: "+92 316 1613442",
  whatsappNumber: "923161613442",
};

// Opens Gmail's web compose window instead of the OS default mail client.
export function gmailComposeHref(to: string, subject?: string, body?: string) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

// Opens a WhatsApp chat with the given number, pre-filled with a message.
export function whatsappHref(number: string, message?: string) {
  const params = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${params}`;
}

// Opens the visitor's own mail client. Unlike the Gmail web compose link this
// is a navigation rather than a pop-up, so it cannot be blocked — it is the
// fallback offered when window.open is refused.
export function mailtoHref(to: string, subject?: string, body?: string) {
  // Deliberately NOT URLSearchParams: it encodes spaces as "+", which many
  // mail clients render literally inside a mailto body. RFC 6068 wants
  // percent-encoding, which is what encodeURIComponent produces.
  const parts: string[] = [];
  if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
  if (body) parts.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${encodeURIComponent(to)}${parts.length ? `?${parts.join("&")}` : ""}`;
}

/**
 * Leadership profile.
 *
 * `name` and `designation` were confirmed by the site owner on 2026-12-09 and
 * are published on /about and in the homepage leadership note.
 *
 * Setting either back to null removes it from the site everywhere, with no
 * component changes needed.
 *
 * `intro` is proposed marketing copy, not a verified biography. Replace or
 * extend it freely. No credentials, employment history or qualifications are
 * published anywhere on this site — add them only from confirmed sources.
 */
export const founder: {
  name: string | null;
  designation: string | null;
  /** Personal site, kept separate from company contact details. */
  portfolioUrl: string | null;
  intro: string;
  photo: string;
  photoAlt: string;
} = {
  name: "Muhammad Shafqat Ashraf",
  designation: "Founder & CEO",
  portfolioUrl: "https://shafqat-ashraf.vercel.app/",
  intro:
    "Building meaningful digital experiences through thoughtful technology, innovation, and a commitment to quality.",
  photo: "/founder.jpg",
  // Fallback only — once `name` is set the components derive alt text from it.
  photoAlt: "Portrait of the founder of 360.Invo",
};

/**
 * Public profiles for 360.Invo.
 *
 * ⚠️ EDIT ME — each href is null until a real profile URL is confirmed.
 * A null entry renders no icon at all, so the footer never shows a dead link,
 * and the URL is omitted from the Organization `sameAs` list. Filling one in
 * makes the icon appear and feeds the structured data automatically.
 *
 * `sameAs` is how search engines tie this site to your other profiles, which
 * is a meaningful signal for brand-name searches.
 */
export const socialProfiles: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null },
  { label: "GitHub", href: null },
  { label: "Twitter / X", href: null },
];

/** Only the confirmed profile URLs, for Organization.sameAs. */
export const sameAs = socialProfiles
  .map((s) => s.href)
  .filter((href): href is string => Boolean(href));
