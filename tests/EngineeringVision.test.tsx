import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import EngineeringVision from "@/components/EngineeringVision";
import { leadership } from "@/data/leadership";

const profile = leadership[0];

describe("EngineeringVision", () => {
  it("renders the section heading", () => {
    render(<EngineeringVision />);
    expect(
      screen.getByRole("heading", { name: /engineering vision & technical philosophy/i }),
    ).toBeInTheDocument();
  });

  it("renders every supplied biography paragraph verbatim", () => {
    const { container } = render(<EngineeringVision />);
    const text = container.textContent ?? "";
    expect(profile.visionParagraphs?.length).toBeGreaterThan(0);
    for (const paragraph of profile.visionParagraphs ?? []) {
      expect(text).toContain(paragraph);
    }
  });

  it("renders the approved philosophy, attributed", () => {
    render(<EngineeringVision />);
    expect(screen.getByText(/core philosophy/i)).toBeInTheDocument();
    expect(screen.getByText(profile.philosophy!)).toBeInTheDocument();
    expect(
      screen.getByText(`${profile.name} · ${profile.designation}`),
    ).toBeInTheDocument();
  });

  it("renders every technical focus area as a list item", () => {
    render(<EngineeringVision />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(profile.focusAreas!.length);
    for (const area of profile.focusAreas ?? []) {
      expect(screen.getByText(area)).toBeInTheDocument();
    }
  });

  /**
   * Focus tags must be terms the person actually used, not inferred skills.
   * Each one has to appear somewhere in their own supplied text.
   */
  it("derives every focus area from the supplied text rather than inferring it", () => {
    const source = [profile.bio, ...(profile.visionParagraphs ?? [])]
      .join(" ")
      .toLowerCase();
    for (const area of profile.focusAreas ?? []) {
      // "Internet of Things (IoT)" -> match on the leading phrase
      const needle = area.replace(/\s*\(.*\)$/, "").toLowerCase();
      expect(source, `focus area "${area}" is not present in the supplied text`).toContain(
        needle,
      );
    }
  });

  it("publishes no fabricated credentials or experience claims", () => {
    const { container } = render(<EngineeringVision />);
    const text = container.textContent ?? "";
    for (const term of [
      /Techanzy/i,
      /Xiaomi/i,
      /University/i,
      /Bachelor/i,
      /B\.?Sc/i,
      /certified/i,
      /\d+\+?\s*years?\b/i,
      /award|winner|ranked|number one|world'?s leading/i,
    ]) {
      expect(text, `unexpected content matching ${term}`).not.toMatch(term);
    }
  });
});
