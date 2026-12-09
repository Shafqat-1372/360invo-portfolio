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
 * ⚠️ EDIT ME — `name` and `designation` are intentionally null.
 * While they are null the website renders the portrait and the intro copy but
 * publishes NO name and NO job title, so nothing unverified about a real person
 * goes live. Fill both in to have them appear automatically — no component
 * changes are needed.
 *
 *   name: "Your Full Name",
 *   designation: "Founder",
 *
 * `intro` is proposed marketing copy, not a verified biography. Replace or
 * extend it freely.
 */
export const founder: {
  name: string | null;
  designation: string | null;
  intro: string;
  photo: string;
  photoAlt: string;
} = {
  name: null,
  designation: null,
  intro:
    "Building meaningful digital experiences through thoughtful technology, innovation, and a commitment to quality.",
  photo: "/founder.jpg",
  // Describes what is visible without asserting an unconfirmed identity.
  // Once `name` is set, the components below use it in the alt text instead.
  photoAlt: "Portrait of the founder of 360.Invo",
};
