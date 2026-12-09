import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Navbar from "@/components/Navbar";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

beforeEach(() => {
  document.body.style.overflow = "";
});

function toggle() {
  return screen.getByRole("button", { name: /open menu|close menu/i });
}

describe("Navbar mobile menu — WCAG 2.2 dialog semantics", () => {
  it("exposes correct toggle state and wiring", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    expect(toggle()).toHaveAttribute("aria-expanded", "false");
    expect(toggle()).toHaveAttribute("aria-controls", "mobile-menu");

    await user.click(toggle());
    expect(toggle()).toHaveAttribute("aria-expanded", "true");
  });

  it("renders the overlay as a labelled modal dialog (SC 4.1.2)", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleName(/site menu/i);
    expect(dialog).toHaveAttribute("id", "mobile-menu");
  });

  it("closes on Escape (SC 2.1.2)", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });

  it("moves focus into the dialog on open (SC 2.4.3)", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());

    const dialog = screen.getByRole("dialog");
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
  });

  it("restores focus to the toggle after closing", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());
    await user.keyboard("{Escape}");

    await waitFor(() => expect(toggle()).toHaveFocus());
  });

  it("locks background scroll while open and releases it on close", async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    await user.click(toggle());
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    await waitFor(() => expect(document.body.style.overflow).toBe(""));
  });

  it("closes when a navigation link is activated", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(toggle());

    const dialog = screen.getByRole("dialog");
    const links = within(dialog).getAllByRole("link");
    await user.click(links[0]);

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  });
});
