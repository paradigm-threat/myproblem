/** Demo allowlist: homepage always resolves to a room. */

export type ChatChannel = {
  slug: string;
  ircChannel: string;
  title: string;
  path: string;
  collectionId?: string;
  /** Room UI language when the visitor has not picked one (e.g. "he"). */
  defaultLang?: string;
};

/** MyProblem product default = Georgia region entry (#mp-general retired). */
export const DEFAULT_CHANNEL_SLUG = "ga-general";

export const DEMO_CHANNELS: Record<string, ChatChannel> = {
  /** Georgia region entry — collections (e.g. Savannah Cat Rescue) live under it. */
  "ga-general": {
    slug: "ga-general",
    ircChannel: "#ga-general",
    title: "MyProblem Georgia",
    path: "/c/ga-general",
  },
  "ga-savannah-cat-rescue": {
    slug: "ga-savannah-cat-rescue",
    ircChannel: "#ga-savannah-cat-rescue",
    title: "Savannah Cat Rescue",
    path: "/c/ga-savannah-cat-rescue",
    collectionId: "savannah-cat-rescue",
  },
  /** Israel MyProblem channel — myproblem-tickets-israel; Hebrew page /il. */
  "il-general": {
    slug: "il-general",
    ircChannel: "#il-general",
    title: "MyProblem ישראל",
    path: "/il",
    defaultLang: "he",
  },
  /** Collection id alias → same IRC room */
  "savannah-cat-rescue": {
    slug: "ga-savannah-cat-rescue",
    ircChannel: "#ga-savannah-cat-rescue",
    title: "Savannah Cat Rescue",
    path: "/c/ga-savannah-cat-rescue",
    collectionId: "savannah-cat-rescue",
  },
  /**
   * Retired alias: old `#mp-general` / `/c/mp-general` links resolve to Georgia.
   * Kept so bookmarks and extension sticky picks still land somewhere real.
   */
  "mp-general": {
    slug: "ga-general",
    ircChannel: "#ga-general",
    title: "MyProblem Georgia",
    path: "/c/ga-general",
  },
};

export function normalizeChannelSlug(raw: string | undefined | null): string {
  return String(raw || "")
    .trim()
    .replace(/^#/, "")
    .toLowerCase();
}

/** Always returns a channel — unknown → ga-general. */
export function resolveChannel(slug?: string | null): ChatChannel {
  const key = normalizeChannelSlug(slug);
  if (key && DEMO_CHANNELS[key]) {
    const ch = DEMO_CHANNELS[key];
    // Prefer canonical slug entry when alias used
    if (key === "savannah-cat-rescue") {
      return DEMO_CHANNELS["ga-savannah-cat-rescue"];
    }
    if (key === "mp-general") {
      return DEMO_CHANNELS["ga-general"];
    }
    return ch;
  }
  return DEMO_CHANNELS[DEFAULT_CHANNEL_SLUG];
}

export function demoChannelList(): ChatChannel[] {
  return [
    DEMO_CHANNELS["ga-general"],
    DEMO_CHANNELS["ga-savannah-cat-rescue"],
    DEMO_CHANNELS["il-general"],
  ];
}
