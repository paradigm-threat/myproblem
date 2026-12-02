import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "../../..");

function read(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

describe("public room intake contracts", () => {
  it("homepage embeds the public room with consumer help CTAs (no ticket form)", () => {
    const page = read("src/app/page.tsx");
    expect(page).toMatch(/PublicChatShell/);
    expect(page).toMatch(/Ask for help/);
    expect(page).toMatch(/Help belongs to everyone/);
    expect(page).toMatch(/ga-general/);
    expect(page).not.toMatch(/OpenChatButton/);
    expect(page).not.toMatch(/Enter the public room/);
    expect(page).not.toMatch(/Type \/ speak \/ video/);
    expect(page).not.toMatch(/SubmitTicketForm/);
  });

  it("/submit redirects to /#room and never mounts ticket form", () => {
    const submit = read("src/app/submit/page.tsx");
    expect(submit).toMatch(/\/#room/);
    expect(submit).not.toMatch(/SubmitTicketForm/);
    expect(submit).not.toMatch(/enqueueSubmission/);
    expect(submit).not.toMatch(/\/api\/tickets/);
  });

  it("SubmitTicketForm stub never enqueues tip outbox", () => {
    const form = read("src/components/SubmitTicketForm.tsx");
    expect(form).toMatch(/\/#room/);
    expect(form).not.toMatch(/enqueueSubmission/);
    expect(form).not.toMatch(/\/api\/tickets/);
    expect(form).not.toMatch(/OutboxQueue/);
  });

  it("channel allowlist is ga-general + savannah rescue (+ retired mp-general alias)", () => {
    const channels = read("src/lib/chat/channels.ts");
    expect(channels).toMatch(/"ga-general"/);
    expect(channels).toMatch(/"ga-savannah-cat-rescue"/);
    expect(channels).toMatch(/DEFAULT_CHANNEL_SLUG = "ga-general"/);
    expect(channels).toMatch(/Retired alias/);
  });

  it("overlay posts to /api/chat/post and Bunny media path", () => {
    const overlay = read("src/components/chat/SubmitProblemOverlay.tsx");
    expect(overlay).toMatch(/\/api\/chat\/post/);
    expect(overlay).toMatch(/\/api\/chat-media\/upload/);
    expect(overlay).toMatch(/formatChannelMediaPost/);
    expect(overlay).not.toMatch(/\/api\/tickets/);
  });

  it("chat post route does not mint tickets", () => {
    const route = read("src/app/api/chat/post/route.ts");
    expect(route).toMatch(/Does \*\*not\*\* mint tip/);
    expect(route).not.toMatch(/\/api\/tickets/);
    expect(route).not.toMatch(/createTicket/);
  });

  it("SiteHeader keeps Chat launcher off the homepage embed", () => {
    const header = read("src/components/SiteHeader.tsx");
    expect(header).toMatch(/ChatLauncherBoot/);
    expect(header).toMatch(/roomOnPage/);
    expect(header).toMatch(/enabled=\{!roomOnPage\}/);
    expect(header).not.toMatch(/href: "\/submit"/);
  });

  it("PublicChatShell always mounts the in-page room (extension never hides it)", () => {
    const shell = read("src/components/chat/PublicChatShell.tsx");
    expect(shell).toMatch(/PublicRoomMount/);
    expect(shell).not.toMatch(/useClevertreeExtensionPresence/);
    expect(shell).not.toMatch(/extensionOnly/);
    expect(shell).not.toMatch(/Extension detected/);
    expect(shell).not.toMatch(/is-extension/);
  });

  it("room loaders load i18n.js before clevertree-room.js", () => {
    for (const file of [
      "src/components/chat/PublicRoomMount.tsx",
      "src/components/ticket/ClevertreeChatMount.tsx",
      "src/lib/chat/launcher.ts",
    ]) {
      const src = read(file);
      const i18nAt = src.indexOf("/chat-room/i18n.js");
      const roomAt = src.indexOf("/chat-room/clevertree-room.js");
      expect(i18nAt, file).toBeGreaterThan(-1);
      expect(i18nAt, file).toBeLessThan(roomAt);
    }
  });

  it("/il is the Hebrew page on #il-general with a Hebrew room default", () => {
    const page = read("src/app/il/page.tsx");
    expect(page).toMatch(/resolveChannel\("il-general"\)/);
    expect(page).toMatch(/"clevertree:default-lang": "he"/);
    expect(page).toMatch(/dir="rtl"/);
    expect(page).toMatch(/PublicChatShell/);
    const mount = read("src/components/chat/PublicRoomMount.tsx");
    expect(mount).toMatch(/defaultLang: channel\.defaultLang/);
    expect(mount).not.toMatch(/isSavannah/);
  });

  it("SI panels cascade: region repo panel, overridden by collection panel", () => {
    const policy = JSON.parse(read("public/chat-room/channel-policy.json"));
    const mp = policy.repos.myproblem;
    const il = mp.channels["il-general"];
    const ga = mp.channels["ga-savannah-cat-rescue"];
    expect(il.irc_channel).toBe("#il-general");
    expect(mp.tip_repos[il.region].name).toBe("myproblem-tickets-israel");
    expect(mp.tip_repos[ga.region].name).toBe("myproblem-tickets-georgia");
    // Israel general has no panel of its own: it inherits the Israel repo panel.
    expect(il.si_markdown_path).toBeUndefined();
    // The Savannah collection overrides the Georgia repo panel.
    expect(ga.si_markdown_path).toBe("hooks/client/si/ga-savannah-cat-rescue/panel.md");
    const gaRepo = mp.tip_repos.georgia;
    const ilRepo = mp.tip_repos.israel;
    expect(gaRepo.si_markdown_path).not.toBe(ilRepo.si_markdown_path);
    expect(gaRepo.collections.map((c: { id: string }) => c.id)).toEqual([
      "savannah-cat-rescue",
    ]);
    expect(ilRepo.collections).toEqual([]);
    expect(read(`public/${gaRepo.si_markdown_path}`)).toMatch(/Savannah Cat Rescue/);
    expect(read(`public/${ilRepo.si_markdown_path}`)).toMatch(/בקרוב/);
  });

  it("every tr() key in the shipped room script exists in the shipped en and he packs", () => {
    const js = read("public/chat-room/clevertree-room.js");
    const keys = new Set<string>();
    for (const m of js.matchAll(/\btr\(\s*"([a-zA-Z0-9_.]+)"/g)) keys.add(m[1]);
    expect(keys.size).toBeGreaterThan(20);
    const en = JSON.parse(read("public/chat-room/i18n/en.json"));
    const he = JSON.parse(read("public/chat-room/i18n/he.json"));
    const embedded = read("public/chat-room/i18n.js");
    const missing: string[] = [];
    for (const k of keys) {
      if (!(k in en) || !(k in he) || !embedded.includes(`"${k}"`)) missing.push(k);
    }
    expect(missing).toEqual([]);
  });

  it("room assets ship tracked-problems demo with lamp solved", () => {
    const catalog = JSON.parse(
      read("public/chat-room/tracked-problems.demo.json"),
    );
    const rows = catalog.by_topic["ga-general"];
    expect(Array.isArray(rows)).toBe(true);
    const lamp = rows.find(
      (r: { id: string }) => r.id === "lamp-coach-lantern",
    );
    expect(lamp?.status).toBe("solved");
    const garage = rows.find(
      (r: { id: string }) => r.id === "garage-ring-power",
    );
    expect(garage?.status).toBe("open");
    const roomJs = read("public/chat-room/clevertree-room.js");
    expect(roomJs).toMatch(/si-tracked/);
    expect(roomJs).toMatch(/tracked-problems\.demo\.json/);
  });
});


