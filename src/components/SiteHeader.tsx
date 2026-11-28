"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  ChatLauncherBoot,
  SITE_CHAT_BTN_ID,
} from "@/components/chat/ChatLauncherBoot";
import { ThemeToggle } from "@/components/ThemeToggle";

type NavItem = { href: string; label: string; sectionId: string };

/** Homepage marketing tabs — hash scroll targets only (no separate marketing pages). */
const HOME_TABS: NavItem[] = [
  { href: "/#room", label: "Room", sectionId: "room" },
  { href: "/#networkers", label: "Networkers", sectionId: "networkers" },
  { href: "/#businesses", label: "Businesses", sectionId: "businesses" },
  { href: "/#investors", label: "Funding", sectionId: "investors" },
  { href: "/#simple-max", label: "Simple Max", sectionId: "simple-max" },
];

/** Sticky header band — section whose top is nearest this line wins. */
const SPY_OFFSET_PX = 96;

type Props = {
  /** Kept for call-site compatibility; all marketing nav is hash tabs. */
  variant?: "home" | "demo";
};

export function SiteHeader(_props: Props = {}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("room");
  const panelId = useId();
  const pathname = usePathname();
  const onHome = pathname === "/";
  const links = HOME_TABS;
  /** Homepage already embeds the room — no second Chat overlay control. */
  const roomOnPage = onHome;
  const spyLockUntil = useRef(0);

  const applyActive = useCallback((sectionId: string, updateHash: boolean) => {
    setActiveId(sectionId);
    if (updateHash && window.location.hash !== `#${sectionId}`) {
      history.replaceState(null, "", `/#${sectionId}`);
    }
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    spyLockUntil.current = Date.now() + 500;
    setActiveId(sectionId);
    history.replaceState(null, "", `/#${sectionId}`);
    const scroller = document.scrollingElement || document.documentElement;
    const top =
      el.getBoundingClientRect().top + scroller.scrollTop - SPY_OFFSET_PX + 8;
    scroller.scrollTop = Math.max(0, top);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  /* Initial hash + scroll-spy when on homepage */
  useEffect(() => {
    if (!onHome) return;

    const sectionIds = HOME_TABS.map((t) => t.sectionId);

    const pickActiveFromScroll = () => {
      if (Date.now() < spyLockUntil.current) return;
      // Last section whose top has crossed under the sticky header wins
      let lastCrossed = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - SPY_OFFSET_PX <= 8) {
          lastCrossed = id;
        }
      }
      applyActive(lastCrossed, true);
    };

    const fromHash = () => {
      const raw = window.location.hash.replace(/^#/, "");
      const el = raw ? document.getElementById(raw) : null;
      if (el) {
        spyLockUntil.current = Date.now() + 500;
        setActiveId(raw);
        const scroller = document.scrollingElement || document.documentElement;
        const top =
          el.getBoundingClientRect().top +
          scroller.scrollTop -
          SPY_OFFSET_PX +
          8;
        scroller.scrollTop = Math.max(0, top);
      }
    };
    fromHash();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        pickActiveFromScroll();
      });
    };

    // Capture on document: some hosts don't bubble scroll to window
    document.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    const interval = window.setInterval(pickActiveFromScroll, 250);
    pickActiveFromScroll();
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(interval);
    };
  }, [onHome, applyActive]);

  const close = () => setOpen(false);

  const onNavClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    close();
    if (onHome) {
      e.preventDefault();
      scrollToSection(item.sectionId);
    }
  };

  const isActive = (item: NavItem) =>
    onHome ? activeId === item.sectionId : false;

  return (
    <>
      <header
        className={`site-header${open ? " is-open" : ""}`}
        data-active-section={onHome ? activeId : undefined}
      >
        <div className="site site-header-inner">
          <div className="nav">
            <Link
              className="brand"
              href="/#room"
              aria-label="MyProblem.app home"
              onClick={(e) => {
                close();
                if (onHome) {
                  e.preventDefault();
                  scrollToSection("room");
                }
              }}
            >
              <Image
                src="/icons/icon-64.png"
                alt=""
                width={36}
                height={36}
                className="brand-mark"
                priority
              />
              <span className="brand-text">MyProblem.app</span>
            </Link>

            <nav
              className="nav-links nav-links-desktop"
              aria-label="Primary"
            >
              {links.map((item) => (
                <a
                  key={item.sectionId}
                  href={onHome ? `#${item.sectionId}` : item.href}
                  className={isActive(item) ? "is-active" : undefined}
                  aria-current={isActive(item) ? "true" : undefined}
                  onClick={(e) => onNavClick(e, item)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              {roomOnPage ? null : (
                <button
                  type="button"
                  id={SITE_CHAT_BTN_ID}
                  className="nav-chat-btn"
                  aria-label="Open public chat"
                  aria-pressed="false"
                >
                  Chat
                </button>
              )}
              <ThemeToggle />
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="nav-toggle-bars" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav
            id={panelId}
            className="nav-panel"
            aria-label="Sections"
            hidden={!open}
          >
            <ul className="nav-panel-list">
              {links.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={onHome ? `#${item.sectionId}` : item.href}
                    className={isActive(item) ? "is-active" : undefined}
                    aria-current={isActive(item) ? "true" : undefined}
                    onClick={(e) => onNavClick(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <ChatLauncherBoot enabled={!roomOnPage} />
    </>
  );
}
