import { describe, expect, it, vi } from "vitest";

vi.mock("next-intl/middleware", () => ({ default: () => () => undefined }));

import { config } from "../proxy";

const runsOn = (path: string) => new RegExp(`^${config.matcher[0]}$`).test(path);

describe("proxy matcher", () => {
  it("leaves the generated /icon route alone (a locale redirect 404s)", () => {
    expect(runsOn("/icon")).toBe(false);
  });

  it("still handles pages", () => {
    expect(runsOn("/")).toBe(true);
    expect(runsOn("/en")).toBe(true);
    expect(runsOn("/en/work/icon-set")).toBe(true);
    expect(runsOn("/icons")).toBe(true);
  });
});
