import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FounderSection from "@/components/FounderSection";
import FounderNote from "@/components/home/FounderNote";
import { founder } from "@/data/site";

/** Exactly the facts confirmed by the site owner. Nothing else may be published. */
const CONFIRMED_NAME = "Muhammad Shafqat Ashraf";
const CONFIRMED_DESIGNATION = "Founder / CEO";

describe("FounderSection", () => {
  it("renders the heading and portrait", () => {
    render(<FounderSection />);
    expect(
      screen.getByRole("heading", { name: /leadership behind 360\.invo/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("publishes the confirmed name and designation", () => {
    render(<FounderSection />);
    expect(screen.getByText(CONFIRMED_NAME)).toBeInTheDocument();
    expect(screen.getByText(CONFIRMED_DESIGNATION)).toBeInTheDocument();
  });

  it("derives alt text from the confirmed identity", () => {
    render(<FounderSection />);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      new RegExp(CONFIRMED_NAME, "i"),
    );
  });

  it("renders the proposed intro copy", () => {
    render(<FounderSection />);
    expect(screen.getByText(/building meaningful digital experiences/i)).toBeInTheDocument();
  });

  /**
   * Authenticity guard. The site owner's personal portfolio lists employers,
   * education and credentials; none of it was confirmed for publication here,
   * so none of it may leak onto the company site.
   */
  it("publishes no unconfirmed credentials, employers or qualifications", () => {
    const { container } = render(<FounderSection />);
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
    ]) {
      expect(text).not.toMatch(term);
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

  it("stays hidden whenever the name is unset", async () => {
    // Guards the gating contract: clearing the name must remove the homepage
    // block entirely rather than render an anonymous portrait.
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
