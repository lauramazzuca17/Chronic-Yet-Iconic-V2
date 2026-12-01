import { getAppShellNav, getShellPageTitle, type ShellNavItem } from "./nav";

/** Design brief: bottom nav bar `#0B4041` @ 80%. */
export const SHELL_BAR_FILL = "rgba(11, 64, 65, 0.8)";

/**
 * Solace pill tab bar (Figma tab-bar 8009:2493): white floating pill,
 * active item = Forest ink pill with icon + label; idle = 45px icon circle.
 */
export const SHELL_NAV_PILL_FILL = "#ffffff";
export const SHELL_NAV_PILL_BORDER = "#e4e9da";
export const SHELL_NAV_PILL_SHADOW = "0px 12px 32px 0px rgba(30, 38, 23, 0.1)";
export const SHELL_ACTIVE_PILL_FILL = "#1e2617";
export const SHELL_ACTIVE_PILL_RADIUS_PX = 999;
/** Icon tints sampled from the Figma render (active leaf / idle glyphs). */
export const SHELL_NAV_ICON_ACTIVE = "#c9dca0";
export const SHELL_NAV_ICON_IDLE = "#949c88";

/** Sign out icon color from design brief / login CTA orange. */
export const SHELL_SIGN_OUT_COLOR = "#f08429";

const HEADER_COPY = {
  eyebrow: "Chronic Yet Iconic",
  signOutAccessibleName: "Sign out",
  subtitles: {
    "/": "Take a look around!",
    "/log": "Track symptoms, vitals, medications, water, mood and other daily events.",
    "/calendar": "Select a day to review everything you logged.",
    "/analytics": "Compare how different factors impact your health over time.",
    "/import": "Upload Apple Health export files to populate your health database.",
  },
} as const;

export type BottomNavChrome = {
  barBackground: typeof SHELL_NAV_PILL_FILL;
  barBorder: typeof SHELL_NAV_PILL_BORDER;
  barShadow: typeof SHELL_NAV_PILL_SHADOW;
  items: ShellNavItem[];
};

export type ActiveNavItemChrome = {
  showPill: boolean;
  pillBackground: typeof SHELL_ACTIVE_PILL_FILL | null;
  pillBorderRadiusPx: number;
  /** Solace: only the active tab shows its label (inside the pill). */
  showLabel: boolean;
  iconColor: typeof SHELL_NAV_ICON_ACTIVE | typeof SHELL_NAV_ICON_IDLE;
};

export type ShellHeaderChrome = {
  eyebrow: string;
  eyebrowUppercase: true;
  title: string;
  subtitle: string;
  signOutAccessibleName: string;
  signOutColor: typeof SHELL_SIGN_OUT_COLOR;
};

export function getBottomNavChrome(): BottomNavChrome {
  return {
    barBackground: SHELL_NAV_PILL_FILL,
    barBorder: SHELL_NAV_PILL_BORDER,
    barShadow: SHELL_NAV_PILL_SHADOW,
    items: getAppShellNav(),
  };
}

export function getActiveNavItemChrome(isActive: boolean): ActiveNavItemChrome {
  if (isActive) {
    return {
      showPill: true,
      pillBackground: SHELL_ACTIVE_PILL_FILL,
      pillBorderRadiusPx: SHELL_ACTIVE_PILL_RADIUS_PX,
      showLabel: true,
      iconColor: SHELL_NAV_ICON_ACTIVE,
    };
  }
  return {
    showPill: false,
    pillBackground: null,
    pillBorderRadiusPx: SHELL_ACTIVE_PILL_RADIUS_PX,
    showLabel: false,
    iconColor: SHELL_NAV_ICON_IDLE,
  };
}

export function getShellHeaderChrome(pathname: string): ShellHeaderChrome {
  const item = getAppShellNav().find((entry) => entry.href === pathname);
  if (!item) {
    throw new Error(`Unknown shell path: ${pathname}`);
  }
  const subtitle =
    HEADER_COPY.subtitles[pathname as keyof typeof HEADER_COPY.subtitles];
  if (!subtitle) {
    throw new Error(`Missing subtitle for shell path: ${pathname}`);
  }
  return {
    eyebrow: HEADER_COPY.eyebrow,
    eyebrowUppercase: true,
    title: getShellPageTitle(item.id),
    subtitle,
    signOutAccessibleName: HEADER_COPY.signOutAccessibleName,
    signOutColor: SHELL_SIGN_OUT_COLOR,
  };
}

export type ScrolledHeaderChrome = {
  sticky: true;
  background: "transparent" | typeof SHELL_BAR_FILL;
  /** Background fade when content scrolls under header (Figma). */
  backgroundTransitionMs: 300;
};

/** Default transparent; when content scrolls under, `#0B4041` @ 80%. */
export function getScrolledHeaderChrome(isScrolled: boolean): ScrolledHeaderChrome {
  return {
    sticky: true,
    background: isScrolled ? SHELL_BAR_FILL : "transparent",
    backgroundTransitionMs: 300,
  };
}

export type ShellNavRoute = {
  label: string;
  href: string;
  title: string;
};

/** Bottom-nav destinations: Home → `/` with title Dashboard, plus siblings. */
export function getShellNavRoutes(): ShellNavRoute[] {
  return getAppShellNav().map((item) => ({
    label: item.label,
    href: item.href,
    title: getShellPageTitle(item.id),
  }));
}

/** Phone column width (brief: phone viewport only; no desktop shell). */
export const SHELL_PHONE_MAX_CONTENT_WIDTH_PX = 430;

/** Figma Home header block (`62801:3888`) — type + padding. */
export const SHELL_CONTENT_GUTTER_PX = 16;

export type ShellHeaderLayout = {
  gutterPx: typeof SHELL_CONTENT_GUTTER_PX;
  paddingTopPx: 23;
  paddingBottomPx: 20;
  stackGapPx: 6;
  eyebrowFontSizePx: 16;
  eyebrowFontWeight: 300;
  eyebrowLineHeightPx: 20;
  titleFontSizePx: 32;
  titleFontWeight: 900;
  titleLineHeightPx: 40;
  subtitleFontSizePx: 16;
  subtitleFontWeight: 500;
  subtitleLineHeightPx: 20;
  signOutIconSrc: "/icons/sign-out.svg";
};

export function getShellHeaderLayout(): ShellHeaderLayout {
  return {
    gutterPx: SHELL_CONTENT_GUTTER_PX,
    paddingTopPx: 23,
    paddingBottomPx: 20,
    stackGapPx: 6,
    eyebrowFontSizePx: 16,
    eyebrowFontWeight: 300,
    eyebrowLineHeightPx: 20,
    titleFontSizePx: 32,
    titleFontWeight: 900,
    titleLineHeightPx: 40,
    subtitleFontSizePx: 16,
    subtitleFontWeight: 500,
    subtitleLineHeightPx: 20,
    signOutIconSrc: "/icons/sign-out.svg",
  };
}

/** Solace tab bar metrics (Figma 8009:2493 / pill-nav 10005:2637). */
export type ShellNavLayout = {
  /** Total reserved height: 8 + (7 + 52 + 7 + 2 border) + 8. */
  barHeightPx: 84;
  outerPadXPx: 23;
  outerPadYPx: 8;
  pillPadPx: 7;
  pillGapPx: 6;
  activeHeightPx: 52;
  activePadLeftPx: 16;
  activePadRightPx: 20;
  activeGapPx: 8;
  idleSizePx: 45;
  iconSizePx: 20;
  labelFontSizePx: 15;
  labelFontWeight: 600;
  /** Fixed so taps aren’t stolen by overlays / overflowing content. */
  position: "fixed";
  zIndex: 50;
};

export function getShellNavLayout(): ShellNavLayout {
  return {
    barHeightPx: 84,
    outerPadXPx: 23,
    outerPadYPx: 8,
    pillPadPx: 7,
    pillGapPx: 6,
    activeHeightPx: 52,
    activePadLeftPx: 16,
    activePadRightPx: 20,
    activeGapPx: 8,
    idleSizePx: 45,
    iconSizePx: 20,
    labelFontSizePx: 15,
    labelFontWeight: 600,
    position: "fixed",
    zIndex: 50,
  };
}

export type PhoneFirstShellLayout = {
  mode: "phone-first";
  hasDesktopShellLayout: false;
  hasWideShellLayout: false;
  desktopBreakpointLayouts: [];
  maxContentWidthPx: typeof SHELL_PHONE_MAX_CONTENT_WIDTH_PX;
};

/** MVP shell is a single phone column — no dedicated desktop/wide layouts. */
export function getPhoneFirstShellLayout(): PhoneFirstShellLayout {
  return {
    mode: "phone-first",
    hasDesktopShellLayout: false,
    hasWideShellLayout: false,
    desktopBreakpointLayouts: [],
    maxContentWidthPx: SHELL_PHONE_MAX_CONTENT_WIDTH_PX,
  };
}
