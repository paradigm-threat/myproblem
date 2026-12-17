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

type NavItem = { href: string; label: string; sectionId?: string };

/** Homepage hash tabs — consumer labels (kit v1.1 IA). */
const HOME_TABS: NavItem[] = [
  { href: "/#room", label: "Ask", sectionId: "room" },
  { href: "/#networkers", label: "Networkers", sectionId: "networkers" },
  { href: "/#transparency", label: "Knowledge", sectionId: "transparency" },
  { href: "/#businesses", label: "Businesses", sectionId: "businesses" },
  { href: "/#faq", label: "FAQ", sectionId: "faq" },
];

/** Hebrew home (/il) hash tabs. */
const HE_TABS: NavItem[] = [
  { href: "/il#room", label: "קבלת עזרה", sectionId: "room" },
  { href: "/il#explore", label: "דוגמאות", sectionId: "explore" },
  { href: "/il#networkers", label: "מחברים", sectionId: "networkers" },
  { href: "/il#businesses", label: "עסקים", sectionId: "businesses" },
  { href: "/il#about", label: "אודות", sectionId: "about" },
];

/** Off-home: same labels, dedicated landings where they exist. */
const OFFHOME_LINKS: NavItem[] = [
  { href: "/#room", label: "Ask" },
  { href: "/networkers", label: "Networkers" },
  { href: "/knowledge", label: "Knowledge" },
  { href: "/businesses", label: "Businesses" },
  { href: "/#faq", label: "FAQ" },
];

const SPY_OFFSET_PX = 96;

type Props = {
  variant?: "home" | "demo";
};

export function SiteHeader(_props: Props = {}) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("room");
  const panelId = useId();
  const pathname = usePathname();
  const he = pathname === "/il";
  const onHome = pathname === "/" || he;
  const homeBase = he ? "/il" : "/";
  const homeTabs = he ? HE_TABS : HOME_TABS;
  const links = onHome ? homeTabs : OFFHOME_LINKS;
  const roomOnPage = onHome;
  const spyLockUntil = useRef(0);

  const applyActive = useCallback((sectionId: string, updateHash: boolean) => {
    setActiveId(sectionId);
    if (updateHash && window.location.hash !== `#${sectionId}`) {
      history.replaceState(null, "", `${homeBase}#${sectionId}`);
    }
  }, [homeBase]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    spyLockUntil.current = Date.now() + 500;
    setActiveId(sectionId);
    history.replaceState(null, "", `${homeBase}#${sectionId}`);
    const scroller = document.scrollingElement || document.documentElement;
    const top =
      el.getBoundingClientRect().top + scroller.scrollTop - SPY_OFFSET_PX + 8;
    scroller.scrollTop = Math.max(0, top);
  }, [homeBase]);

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

  useEffect(() => {
    if (!onHome) return;
    const sectionIds = homeTabs.map((t) => t.sectionId!).filter(Boolean);

    const pickActiveFromScroll = () => {
      if (Date.now() < spyLockUntil.current) return;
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
        setActiveId(
          sectionIds.includes(raw) ? raw : sectionIds[0],
        );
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
  }, [onHome, homeTabs, applyActive]);

  const close = () => setOpen(false);

  const onNavClick = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    close();
    if (onHome && item.sectionId) {
      e.preventDefault();
      scrollToSection(item.sectionId);
    }
  };

  const isActive = (item: NavItem) => {
    if (onHome && item.sectionId) return activeId === item.sectionId;
    if (!onHome && item.href !== "/#room") {
      return pathname === item.href || pathname.startsWith(item.href + "/");
    }
    return false;
  };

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
              href={`${homeBase}#room`}
              aria-label={he ? "דף הבית של MyProblem.app" : "MyProblem.app home"}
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
              aria-label={he ? "ניווט ראשי" : "Primary"}
            >
              {links.map((item) => (
                <a
                  key={item.label + item.href}
                  href={
                    onHome && item.sectionId
                      ? `#${item.sectionId}`
                      : item.href
                  }
                  className={isActive(item) ? "is-active" : undefined}
                  aria-current={isActive(item) ? "true" : undefined}
                  onClick={(e) => onNavClick(e, item)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a
                className="nav-lang"
                href={he ? "/" : "/il"}
                hrefLang={he ? "en" : "he"}
                lang={he ? "en" : "he"}
              >
                {he ? "English" : "עברית"}
              </a>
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
              <ThemeToggle locale={he ? "he" : "en"} />
              <button
                type="button"
                className="nav-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={
                  he
                    ? open
                      ? "סגירת התפריט"
                      : "פתיחת התפריט"
                    : open
                      ? "Close menu"
                      : "Open menu"
                }
                onClick={() => setOpen((v) => !v)}
              >
                <span className="nav-toggle-bars" aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav
            id={panelId}
            className="nav-panel"
            aria-label={he ? "חלקים" : "Sections"}
            hidden={!open}
          >
            <ul className="nav-panel-list">
              {links.map((item) => (
                <li key={item.label + item.href}>
                  <a
                    href={
                      onHome && item.sectionId
                        ? `#${item.sectionId}`
                        : item.href
                    }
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
