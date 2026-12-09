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
    await user.click(screen.getByRole("button", { name: /send via email/i }));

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
