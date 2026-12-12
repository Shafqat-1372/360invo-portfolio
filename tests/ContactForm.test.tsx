import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "@/components/ContactForm";

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(/^name$/i), "Ada Lovelace");
  await user.type(screen.getByLabelText(/^email$/i), "ada@example.com");
  await user.selectOptions(screen.getByLabelText(/project type/i), "Edge AI");
  await user.selectOptions(screen.getByLabelText(/timeline/i), "1–3 Months");
  await user.type(
    screen.getByLabelText(/project description/i),
    "We need an on-device anomaly detector.",
  );
}

const openSpy = vi.fn();

beforeEach(() => {
  openSpy.mockReset();
  vi.stubGlobal("open", openSpy);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("ContactForm — validation", () => {
  it("does not attempt delivery when required fields are empty", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(openSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
  });

  it("moves focus to the first invalid field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(screen.getByLabelText(/^name$/i)).toHaveFocus();
  });
});

describe("ContactForm — blocked pop-up (the critical path)", () => {
  it("does NOT report success when window.open is blocked", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue(null); // popup blocker
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(screen.queryByText(/one step left/i)).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(/blocked the new tab/i);
    expect(screen.getByText(/nothing was sent/i)).toBeInTheDocument();
  });

  it("treats an already-closed window as a failure", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue({ closed: true } as unknown as Window);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    expect(screen.getByRole("alert")).toHaveTextContent(/blocked the new tab/i);
  });

  it("PRESERVES the user's input after a blocked attempt", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue(null);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));
    await user.click(screen.getByRole("button", { name: /back to the form/i }));

    expect(screen.getByLabelText(/^name$/i)).toHaveValue("Ada Lovelace");
    expect(screen.getByLabelText(/^email$/i)).toHaveValue("ada@example.com");
    expect(screen.getByLabelText(/project description/i)).toHaveValue(
      "We need an on-device anomaly detector.",
    );
  });

  it("offers an unblockable mailto fallback carrying the inquiry", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue(null);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    const fallback = within(screen.getByRole("alert")).getByRole("link", {
      name: /open in my email app/i,
    });
    const href = fallback.getAttribute("href") ?? "";
    expect(href.startsWith("mailto:")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Ada Lovelace");
    expect(decodeURIComponent(href)).toContain("on-device anomaly detector");
  });
});

describe("ContactForm — verified open", () => {
  it("confirms only that the tab opened, not that anything was sent", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue({ closed: false } as unknown as Window);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent(/whatsapp opened/i);
    expect(status).toHaveTextContent(/nothing has been sent yet/i);
  });

  it("passes the correctly encoded URL to window.open", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue({ closed: false } as unknown as Window);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    const url = openSpy.mock.calls[0][0] as string;
    expect(url.startsWith("https://wa.me/")).toBe(true);
    expect(decodeURIComponent(url)).toContain("Ada Lovelace");
    expect(url).not.toContain(" ");
  });

  it("keeps the answers after a verified open, and clears only on request", async () => {
    const user = userEvent.setup();
    openSpy.mockReturnValue({ closed: false } as unknown as Window);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));

    await user.click(screen.getByRole("button", { name: /back to the form/i }));
    expect(screen.getByLabelText(/^name$/i)).toHaveValue("Ada Lovelace");

    await user.click(screen.getByRole("button", { name: /send via whatsapp/i }));
    await user.click(screen.getByRole("button", { name: /start a new inquiry/i }));
    expect(screen.getByLabelText(/^name$/i)).toHaveValue("");
  });
});


describe("ContactForm — Netlify Forms submission (the primary path)", () => {
  function mockFetch(ok: boolean) {
    const spy = vi.fn().mockResolvedValue({ ok } as Response);
    vi.stubGlobal("fetch", spy);
    return spy;
  }

  it("POSTs every field to the Netlify form endpoint", async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetch(true);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("/__forms.html");
    expect(init.method).toBe("POST");

    const body = new URLSearchParams(init.body as string);
    expect(body.get("form-name")).toBe("project-inquiry");
    expect(body.get("name")).toBe("Ada Lovelace");
    expect(body.get("email")).toBe("ada@example.com");
    expect(body.get("projectType")).toBe("Edge AI");
    expect(body.get("timeline")).toBe("1–3 Months");
    expect(body.get("description")).toContain("on-device anomaly detector");
  });

  it("shows a thank-you message once the submission is accepted", async () => {
    const user = userEvent.setup();
    mockFetch(true);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(await screen.findByRole("status")).toHaveTextContent(/we.{0,3}ve received your enquiry/i);
  });

  /** A non-OK response must never be reported to the visitor as sent. */
  it("reports failure and preserves input when the request is rejected", async () => {
    const user = userEvent.setup();
    mockFetch(false);
    render(<ContactForm />);

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn.{0,3}t send that/i);

    await user.click(screen.getByRole("button", { name: /back to the form and retry/i }));
    expect(screen.getByLabelText(/^name$/i)).toHaveValue("Ada Lovelace");
  });

  it("does not submit when validation fails", async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetch(true);
    render(<ContactForm />);

    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
  });

  it("silently discards a submission when the honeypot is filled", async () => {
    const user = userEvent.setup();
    const fetchSpy = mockFetch(true);
    const { container } = render(<ContactForm />);

    await fillValidForm(user);
    const honeypot = container.querySelector<HTMLInputElement>('input[name="bot-field"]');
    expect(honeypot).not.toBeNull();
    await user.type(honeypot!, "i-am-a-bot");
    await user.click(screen.getByRole("button", { name: /send enquiry/i }));

    // No request is made, and the bot sees the normal success state.
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(await screen.findByRole("status")).toBeInTheDocument();
  });
});
