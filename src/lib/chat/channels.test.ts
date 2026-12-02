import { describe, expect, it } from "vitest";
import {
  DEFAULT_CHANNEL_SLUG,
  demoChannelList,
  normalizeChannelSlug,
  resolveChannel,
} from "./channels";

describe("resolveChannel", () => {
  it("defaults homepage-style empty slug to ga-general", () => {
    const ch = resolveChannel(undefined);
    expect(ch.slug).toBe(DEFAULT_CHANNEL_SLUG);
    expect(ch.ircChannel).toBe("#ga-general");
    expect(ch.path).toBe("/c/ga-general");
  });

  it("retires mp-general as an alias of ga-general", () => {
    const ch = resolveChannel("mp-general");
    expect(ch.slug).toBe("ga-general");
    expect(ch.ircChannel).toBe("#ga-general");
    expect(ch.path).toBe("/c/ga-general");
  });

  it("resolves ga-savannah-cat-rescue", () => {
    expect(resolveChannel("#ga-savannah-cat-rescue").ircChannel).toBe(
      "#ga-savannah-cat-rescue",
    );
  });

  it("maps collection alias savannah-cat-rescue to ga channel", () => {
    const ch = resolveChannel("savannah-cat-rescue");
    expect(ch.slug).toBe("ga-savannah-cat-rescue");
    expect(ch.path).toBe("/c/ga-savannah-cat-rescue");
  });

  it("unknown slug still returns a room (ga-general)", () => {
    const ch = resolveChannel("totally-unknown-xyz");
    expect(ch.ircChannel).toBe("#ga-general");
  });

  it("demo allowlist is the three live rooms", () => {
    const list = demoChannelList();
    expect(list).toHaveLength(3);
    expect(list.map((c) => c.slug).sort()).toEqual([
      "ga-general",
      "ga-savannah-cat-rescue",
      "il-general",
    ]);
  });

  it("resolves the Israel channel with a Hebrew default", () => {
    const ch = resolveChannel("#il-general");
    expect(ch.ircChannel).toBe("#il-general");
    expect(ch.path).toBe("/il");
    expect(ch.defaultLang).toBe("he");
  });

  it("normalizes hash and case", () => {
    expect(normalizeChannelSlug("#GA-General")).toBe("ga-general");
  });
});
