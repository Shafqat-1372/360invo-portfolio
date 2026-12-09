import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import FounderSection from "@/components/FounderSection";
import FounderNote from "@/components/home/FounderNote";
import { founder } from "@/data/site";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});

describe("FounderSection — identity safety", () => {
  it("renders the portrait and heading", () => {
    render(<FounderSection />);
    expect(
      screen.getByRole("heading", { name: /leadership behind 360\.invo/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("publishes NO name or designation while they are unconfirmed", () => {
    // Guards the privacy commitment: with the placeholders null, nothing
    // identifying a real person may reach the DOM.
    expect(founder.name).toBeNull();
    expect(founder.designation).toBeNull();

    const { container } = render(<FounderSection />);
    expect(container.textContent).not.toMatch(/founder\s*&|chief|CEO|CTO/i);
  });

  it("uses descriptive alt text that does not assert an unconfirmed identity", () => {
    render(<FounderSection />);
    const img = screen.getByRole("img");
    expect(img).toHaveAccessibleName(/portrait of the founder of 360\.invo/i);
  });

  it("still renders the proposed intro copy", () => {
    render(<FounderSection />);
    expect(screen.getByText(/building meaningful digital experiences/i)).toBeInTheDocument();
  });
});

describe("FounderNote (homepage) — gated on a confirmed name", () => {
  it("renders nothing while the name is unconfirmed", () => {
    const { container } = render(<FounderNote />);
    expect(container).toBeEmptyDOMElement();
  });
});
