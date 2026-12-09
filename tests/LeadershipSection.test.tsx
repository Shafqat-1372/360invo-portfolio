import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import LeadershipSection from "@/components/LeadershipSection";
import FounderNote from "@/components/home/FounderNote";
import { leadership } from "@/data/leadership";
import { founder } from "@/data/site";

/** Exactly the facts confirmed by the site owner. Nothing else may be published. */
const CONFIRMED_NAME = "Muhammad Shafqat Ashraf";
const CONFIRMED_DESIGNATION = "Founder & CEO";

describe("LeadershipSection", () => {
  it("renders the section heading and supporting copy", () => {
    render(<LeadershipSection />);
    expect(
      screen.getByRole("heading", { name: /the people behind 360\.invo/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/leadership driven by technology/i)).toBeInTheDocument();
  });

  it("publishes the confirmed name and designation", () => {
    render(<LeadershipSection />);
    expect(screen.getByRole("heading", { name: CONFIRMED_NAME })).toBeInTheDocument();
    expect(screen.getByText(CONFIRMED_DESIGNATION)).toBeInTheDocument();
  });

  it("renders one card per verified profile and nothing more", () => {
    render(<LeadershipSection />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(leadership.length);
    expect(within(cards[0]).getByRole("img")).toHaveAccessibleName(
      new RegExp(CONFIRMED_NAME, "i"),
    );
  });

  it("reuses the authentic founder portrait", () => {
    render(<LeadershipSection />);
    const src = screen.getByRole("img").getAttribute("src") ?? "";
    expect(src).toContain("founder");
    expect(leadership[0].photo.width).toBe(1000);
    expect(leadership[0].photo.height).toBe(1286);
  });

  it("links the personal portfolio in a new tab, safely", () => {
    render(<LeadershipSection />);
    const link = screen.getByRole("link", { name: /personal portfolio/i });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
  });

  /**
   * Authenticity guard. The site owner's personal portfolio lists employers,
   * education and credentials; none was confirmed for publication here, so none
   * may leak onto the company site. Also guards against placeholder executives
   * being invented to fill the grid.
   */
  it("publishes no unconfirmed credentials, employers or fabricated profiles", () => {
    const { container } = render(<LeadershipSection />);
    const text = container.textContent ?? "";
    for (const term of [
      /Techanzy/i,
      /Xiaomi/i,
      /Challenge Apparels/i,
      /Upwork/i,
      /Fiverr/i,
      /University/i,
      /Bachelor/i,
      /B\.?Sc/i,
      /\d+\+?\s*years?\b/i,
      /John|Jane|Doe|Lorem|Placeholder|Example/i,
    ]) {
      expect(text, `unexpected content matching ${term}`).not.toMatch(term);
    }
  });

  it("renders no quotation unless one is explicitly supplied", () => {
    const { container } = render(<LeadershipSection />);
    expect(leadership.every((p) => !p.quote)).toBe(true);
    expect(container.querySelector("blockquote")).toBeNull();
  });

  it("every profile in the data set is a real, fully-specified person", () => {
    for (const profile of leadership) {
      expect(profile.name.trim().length).toBeGreaterThan(0);
      expect(profile.designation.trim().length).toBeGreaterThan(0);
      expect(profile.bio.trim().length).toBeGreaterThan(0);
      expect(profile.photoAlt).toContain(profile.name);
    }
  });
});

describe("FounderNote (homepage)", () => {
  it("renders once the name is confirmed", () => {
    render(<FounderNote />);
    expect(screen.getByText(CONFIRMED_NAME)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /more about 360\.invo/i })).toHaveAttribute(
      "href",
      "/about",
    );
  });

  it("stays hidden whenever the name is unset", () => {
    const original = founder.name;
    try {
      (founder as { name: string | null }).name = null;
      const { container } = render(<FounderNote />);
      expect(container).toBeEmptyDOMElement();
    } finally {
      (founder as { name: string | null }).name = original;
    }
  });
});
