import { describe, it, expect } from "vitest";
import {
  validateContactForm,
  sanitizeText,
  formatContactMessage,
  type ContactFormData,
} from "@/lib/validation";
import { gmailComposeHref, whatsappHref, mailtoHref } from "@/data/site";

const valid: ContactFormData = {
  name: "Ada Lovelace",
  company: "Analytical Engines",
  email: "ada@example.com",
  phone: "+92 300 1234567",
  projectType: "Edge AI",
  description: "We need an on-device anomaly detector.",
  timeline: "1–3 Months",
};

describe("validateContactForm", () => {
  it("accepts a complete valid form", () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  it.each(["name", "email", "projectType", "description", "timeline"] as const)(
    "requires %s",
    (field) => {
      const errors = validateContactForm({ ...valid, [field]: "" });
      expect(errors[field]).toBeTruthy();
    },
  );

  it("treats optional company and phone as optional", () => {
    expect(validateContactForm({ ...valid, company: "", phone: "" })).toEqual({});
  });

  it.each([
    "no-at-sign",
    "missing@domain",
    "@nolocal.com",
    "spaces in@email.com",
  ])("rejects invalid email %s", (email) => {
    expect(validateContactForm({ ...valid, email }).email).toBeTruthy();
  });

  it("enforces length boundaries", () => {
    expect(validateContactForm({ ...valid, name: "a".repeat(121) }).name).toBeTruthy();
    expect(validateContactForm({ ...valid, phone: "1".repeat(41) }).phone).toBeTruthy();
    expect(validateContactForm({ ...valid, company: "c".repeat(161) }).company).toBeTruthy();
    expect(
      validateContactForm({ ...valid, description: "d".repeat(4001) }).description,
    ).toBeTruthy();
  });
});

describe("sanitizeText", () => {
  it("strips angle brackets and trims", () => {
    expect(sanitizeText("  <script>hi</script>  ")).toBe("scripthi/script");
  });

  it("caps length at 4000", () => {
    expect(sanitizeText("x".repeat(5000))).toHaveLength(4000);
  });
});

describe("formatContactMessage", () => {
  it("includes every supplied field", () => {
    const msg = formatContactMessage(valid);
    expect(msg).toContain("Ada Lovelace");
    expect(msg).toContain("ada@example.com");
    expect(msg).toContain("Edge AI");
    expect(msg).toContain("on-device anomaly detector");
  });

  it("omits blank optional fields", () => {
    const msg = formatContactMessage({ ...valid, company: "", phone: "" });
    expect(msg).not.toContain("Company:");
    expect(msg).not.toContain("Phone:");
  });
});

/**
 * These guard the lead-delivery path. A regression here silently corrupts
 * every inquiry, so the encoding is asserted explicitly.
 */
describe("lead delivery URLs", () => {
  const tricky = "Tom & Jerry = 100% #1\nnext line";

  it("whatsappHref percent-encodes the message", () => {
    const url = whatsappHref("923161613442", tricky);
    expect(url.startsWith("https://wa.me/923161613442?text=")).toBe(true);
    expect(url).not.toContain("\n");
    expect(url).toContain("%26"); // &
    expect(url).toContain("%23"); // #
    expect(decodeURIComponent(url.split("?text=")[1])).toBe(tricky);
  });

  it("gmailComposeHref encodes subject and body safely", () => {
    const url = gmailComposeHref("to@example.com", "Sub & ject", tricky);
    expect(url.startsWith("https://mail.google.com/mail/?")).toBe(true);
    const params = new URLSearchParams(url.split("?")[1]);
    expect(params.get("to")).toBe("to@example.com");
    expect(params.get("su")).toBe("Sub & ject");
    expect(params.get("body")).toBe(tricky);
  });

  it("mailtoHref percent-encodes spaces rather than using +", () => {
    const url = mailtoHref("to@example.com", "New inquiry", "hello world");
    expect(url).toContain("subject=New%20inquiry");
    expect(url).toContain("body=hello%20world");
    expect(url).not.toContain("+");
  });

  it("mailtoHref omits the query when nothing is supplied", () => {
    expect(mailtoHref("to@example.com")).toBe("mailto:to%40example.com");
  });
});
