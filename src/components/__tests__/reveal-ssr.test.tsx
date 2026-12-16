import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Reveal } from "../reveal";

const motionPreference = vi.hoisted(() => ({ reduce: false }));

vi.mock("motion/react", async (importOriginal) => ({
  ...(await importOriginal<typeof import("motion/react")>()),
  useReducedMotion: () => motionPreference.reduce,
}));

describe("Reveal server/client markup", () => {
  it.each([false, true])("starts hidden when reduced motion is %s", (reduce) => {
    motionPreference.reduce = reduce;
    render(
      <Reveal>
        <p>content</p>
      </Reveal>,
    );
    expect(screen.getByText("content").parentElement?.getAttribute("style")).toContain("opacity: 0");
  });
});
