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
