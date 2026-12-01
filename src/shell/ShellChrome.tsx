"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SignOutButton } from "@/components/SignOutButton";
import {
  getActiveNavItemChrome,
  getBottomNavChrome,
  getPhoneFirstShellLayout,
  getScrolledHeaderChrome,
  getShellHeaderChrome,
  getShellHeaderLayout,
  getShellNavLayout,
} from "@/shell/chrome";
import { ANALYTICS_BODY_BG } from "@/analytics/layout";
import { LOG_BODY_BG } from "@/log/layout";
import { SOLACE } from "@/styles/solace";

const NAV_ICONS: Record<string, string> = {
  home: "/icons/nav-home.svg",
  log: "/icons/nav-log.svg",
  calendar: "/icons/nav-calendar.svg",
  analytics: "/icons/nav-analytics.svg",
  import: "/icons/nav-import.svg",
};

const TEXT_SHADOW = "0px 1px 3px rgba(0,0,0,0.3), 0px 4px 8px rgba(0,0,0,0.15)";

export function ShellChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const phone = getPhoneFirstShellLayout();
  const nav = getBottomNavChrome();
  const header = getShellHeaderChrome(pathname);
  const scrolled = getScrolledHeaderChrome(isScrolled);
  const headerLayout = getShellHeaderLayout();
  const navLayout = getShellNavLayout();
  // Solace Home draws its own greeting header on a Linen background.
  const isHome = pathname === "/";

  useEffect(() => {
    const scrollEl = contentRef.current;
    if (!scrollEl) return;

    const onScroll = () => setIsScrolled(scrollEl.scrollTop > 0);
    onScroll();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => scrollEl.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div
      style={{
        height: "100dvh",
        overflow: "hidden",
        backgroundColor: isHome ? SOLACE.linen : "#0b4041",
        backgroundImage: isHome ? "none" : 'url("/images/login-pond.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "#ffffff",
        fontFamily: 'var(--font-geist-sans), "Geist", system-ui, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: phone.maxContentWidthPx,
          marginInline: "auto",
          height: "100dvh",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {isHome ? null : (
        <header
          style={{
            position: "relative",
            flexShrink: 0,
            zIndex: 10,
            background: scrolled.background,
            transition: `background ${scrolled.backgroundTransitionMs}ms ease`,
            boxSizing: "border-box",
            paddingTop: headerLayout.paddingTopPx,
            paddingBottom: headerLayout.paddingBottomPx,
            paddingLeft: headerLayout.gutterPx,
            paddingRight: headerLayout.gutterPx,
            display: "flex",
            flexDirection: "column",
            gap: headerLayout.stackGapPx,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              width: "100%",
              // Match Figma eyebrow row height — don't let controls inflate gap to title.
              minHeight: headerLayout.eyebrowLineHeightPx,
            }}
          >
            <p
              style={{
                margin: 0,
                flex: 1,
                minWidth: 0,
                fontSize: headerLayout.eyebrowFontSizePx,
                fontWeight: headerLayout.eyebrowFontWeight,
                lineHeight: `${headerLayout.eyebrowLineHeightPx}px`,
                letterSpacing: 0,
                textTransform: header.eyebrowUppercase ? "uppercase" : "none",
                color: "#ffffff",
                textShadow: TEXT_SHADOW,
              }}
            >
              {header.eyebrow}
            </p>
            <SignOutButton />
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: headerLayout.titleFontSizePx,
              fontWeight: headerLayout.titleFontWeight,
              lineHeight: `${headerLayout.titleLineHeightPx}px`,
              color: "#ffffff",
              textShadow: TEXT_SHADOW,
            }}
          >
            {header.title}
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: headerLayout.subtitleFontSizePx,
              fontWeight: headerLayout.subtitleFontWeight,
              lineHeight: `${headerLayout.subtitleLineHeightPx}px`,
              color: "#ffffff",
              textShadow: TEXT_SHADOW,
              maxWidth: 300,
            }}
          >
            {header.subtitle}
          </p>
        </header>
        )}

        <div
          ref={contentRef}
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: "auto",
            overflowX: "hidden",
            paddingBottom: navLayout.barHeightPx,
            // Log Main is brand3; Analytics Main is brand5 (pond stays in header).
            backgroundColor:
              pathname === "/log"
                ? LOG_BODY_BG
                : pathname === "/analytics"
                  ? ANALYTICS_BODY_BG
                  : undefined,
          }}
        >
          {children}
        </div>

        <nav
          aria-label="Primary"
          style={{
            position: navLayout.position,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: navLayout.zIndex,
            boxSizing: "border-box",
            display: "flex",
            justifyContent: "center",
            // Figma wrapper: px 23 / py 8. Narrow phones (<400px) tighten the
            // side padding so all five tabs fit without wrapping.
            paddingTop: navLayout.outerPadYPx,
            paddingBottom: `calc(${navLayout.outerPadYPx}px + env(safe-area-inset-bottom))`,
            paddingInline: `clamp(8px, calc((100vw - 352px) / 2), ${navLayout.outerPadXPx}px)`,
            width: "100%",
            maxWidth: phone.maxContentWidthPx,
            marginInline: "auto",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              pointerEvents: "auto",
              display: "flex",
              alignItems: "center",
              gap: navLayout.pillGapPx,
              padding: navLayout.pillPadPx,
              background: nav.barBackground,
              border: `1px solid ${nav.barBorder}`,
              borderRadius: 999,
              boxShadow: nav.barShadow,
              boxSizing: "border-box",
              maxWidth: "100%",
            }}
          >
            {nav.items.map((item) => {
              const active = pathname === item.href;
              const chrome = getActiveNavItemChrome(active);
              const iconSrc = NAV_ICONS[item.id] ?? NAV_ICONS.home;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  style={{
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: navLayout.activeGapPx,
                    height: chrome.showPill
                      ? navLayout.activeHeightPx
                      : navLayout.idleSizePx,
                    width: chrome.showPill ? "auto" : navLayout.idleSizePx,
                    paddingLeft: chrome.showPill ? navLayout.activePadLeftPx : 0,
                    paddingRight: chrome.showPill
                      ? navLayout.activePadRightPx
                      : 0,
                    borderRadius: chrome.pillBorderRadiusPx,
                    background: chrome.pillBackground ?? "transparent",
                    textDecoration: "none",
                    boxSizing: "border-box",
                    transition: "background 200ms ease",
                  }}
                >
                  {/* Same app icons, tinted with a CSS mask to the Solace colours */}
                  <span
                    aria-hidden
                    style={{
                      display: "block",
                      flexShrink: 0,
                      width: navLayout.iconSizePx,
                      height: navLayout.iconSizePx,
                      backgroundColor: chrome.iconColor,
                      WebkitMaskImage: `url(${iconSrc})`,
                      maskImage: `url(${iconSrc})`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                  {chrome.showLabel ? (
                    <span
                      style={{
                        fontSize: navLayout.labelFontSizePx,
                        fontWeight: navLayout.labelFontWeight,
                        lineHeight: "normal",
                        color: "#ffffff",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.label}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
