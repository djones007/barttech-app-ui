"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

// --- Types ---

export type NavLinkItem = {
  kind: "link";
  href: string;
  label: string;
  icon?: React.ElementType;
  /**
   * Match this href EXACTLY — do not treat descendant routes as active.
   * Needed by any app whose index page is itself a nav row: an app rooted at
   * `/admin` with a Dashboard row pointing at `/admin` would otherwise show
   * Dashboard active on `/admin/orders`, `/admin/settings` and every other
   * page, because those are all descendants of it.
   */
  exact?: boolean;
  /**
   * This row points at a different application, not a route in this one.
   * Renders a plain `<a target="_blank"
   * rel="noopener noreferrer">` with a visible external-link affordance, and
   * is never marked active.
   *
   * The active check is skipped rather than merely failing: `isActive`
   * compares against `usePathname()`, which is a path (`/tickets`) and can
   * never equal an absolute URL. Left in, an external row is permanently
   * inactive AND — worse — it drags its parent group's `hasActiveChild` to
   * false, so a group of nothing but external links never highlights at all.
   */
  /**
   * One line saying what this row is for. Shows as a tooltip on hover and
   * keyboard focus. Touch screens have no hover, so any description also adds a
   * "What's this?" switch above the nav that prints them under the rows.
   */
  description?: string;
  external?: boolean;
};

export type NavChildItem = {
  href: string;
  label: string;
  icon?: React.ElementType;
  /** See `NavLinkItem.exact`. */
  exact?: boolean;
  /** See `NavLinkItem.external`. */
  external?: boolean;
  /** See `NavLinkItem.description`. */
  description?: string;
};

export type NavGroupItem = {
  kind: "group";
  label: string;
  icon?: React.ElementType;
  /** See `NavLinkItem.description`. */
  description?: string;
  children: NavChildItem[];
};

/** A plain heading that starts a block of rows, so a long sidebar reads as labelled blocks. Not clickable. */
export type NavSectionItem = {
  kind: "section";
  label: string;
};

export type NavItem = NavLinkItem | NavGroupItem | NavSectionItem;

export type LeftNavProps = {
  /** Shown in the sidebar header and the mobile top bar. */
  appName: string;
  /** Letter in the logo square. Defaults to the first character of `appName`. */
  appInitial?: string;
  /** Main navigation. Mix `link` and `group` entries. */
  navItems: NavItem[];
  /** Shown above the sign-out button. Omit if the app has no auth. */
  userEmail?: string;
  /** Pass a server action. Omit and the sign-out row is not rendered. */
  onSignOut?: () => void;
  /**
   * URL for sign-out navigation. Use this instead of `onSignOut` when sign-out
   * should be a plain GET navigation to a route handler — this survives
   * Next.js deployments because it carries no server-action content-hash ID.
   * When both are set, `signOutHref` takes precedence.
   */
  signOutHref?: string;
  /** Pinned bottom link. Pass `null` to hide it (an app with no `/changelog` page). */
  changelogHref?: string | null;
  /** Pinned bottom link. Pass `null` to hide it (an app with no `/help` page). */
  helpHref?: string | null;

  // --- Accommodations for existing consumers (all optional, all additive) ---

  /**
   * Where the logo/app-name links to. Defaults to `/`. Apps mounted under a
   * segment (`/admin/dashboard`) set their own root here so the header link is
   * not a route out of the app shell.
   */
  homeHref?: string;
  /**
   * REPLACES the default `w-60` width class — it does not append, because two
   * competing Tailwind width classes in one string resolve by stylesheet order,
   * not by string order, and this repo carries no `tailwind-merge`.
   * Whatever you pass here, the page layout's left padding must match it
   * (`md:pl-60` for the default).
   */
  widthClassName?: string;
  /**
   * Appended to the `<aside>` classes. For non-conflicting overrides only
   * (background, border colour, z-index). Use `widthClassName` for width.
   */
  className?: string;
  /**
   * Inline style on the `<aside>`. For consumers that theme through CSS custom
   * properties (`{ background: "var(--surface)" }`) rather than Tailwind
   * colour classes. Note this styles the shell only, not the individual rows —
   * a fully themed variant is not solved yet.
   */
  style?: React.CSSProperties;
  /**
   * Rendered in the pinned bottom block, above Changelog/Help. For an
   * environment badge, a tenant switcher, a version string.
   */
  footer?: React.ReactNode;
  /**
   * Hex colour for the app logo square and the active nav row background.
   * Defaults to `#0f172a` (slate-900). Must have ≥ 4.5:1 contrast ratio
   * against white — every Tailwind `*-700` shade and darker satisfies this.
   *
   * Passed as an inline `backgroundColor` style so consuming apps can supply
   * any hex without Tailwind safelisting.
   */
  accent?: string;

  /**
   * When the nav's links are fetched ahead of a click. `"auto"` (default) is
   * next/link's own behaviour: every visible row is prefetched on every page
   * load, and each prefetch is a full request through the app's proxy.
   * `"intent"` fetches a row only when a mouse, finger or keyboard focus
   * reaches it, and shows a thin bar at the top of the screen from the click
   * until the new page arrives. Use it where each request costs something
   * (a session check, a permission lookup).
   */
  prefetch?: "auto" | "intent";
};

// --- Intent prefetch ---

type Intent = {
  warm: (href: string) => void;
  /** Mouse version of `warm`: waits a moment, so sweeping down the list fetches nothing on the way. */
  hover: (href: string) => void;
  leave: () => void;
  go: (href: string, e: React.MouseEvent) => void;
};

/** The pending hover fetch. One per page is enough: there is one mouse. */
let dwell: ReturnType<typeof setTimeout> | undefined;

function stopDwell() {
  clearTimeout(dwell);
}

function startDwell(run: () => void) {
  stopDwell();
  dwell = setTimeout(run, 80);
}

/** `null` = leave next/link to its default prefetching. */
const IntentContext = createContext<Intent | null>(null);

/** Link props for intent mode. `tip` handlers are kept: both run. */
function intentProps(intent: Intent | null, href: string, tip: ReturnType<typeof tipHandlers> = {}) {
  if (!intent) return tip;
  return {
    ...tip,
    prefetch: false as const,
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      tip.onPointerEnter?.(e);
      if (e.pointerType === "mouse") intent.hover(href);
    },
    onPointerLeave: () => {
      tip.onPointerLeave?.();
      intent.leave();
    },
    onTouchStart: () => intent.warm(href),
    onFocus: (e: React.FocusEvent<HTMLElement>) => {
      tip.onFocus?.(e);
      intent.warm(href);
    },
  };
}

// --- Helpers ---

function cls(...args: (string | false | null | undefined)[]): string {
  return args.filter(Boolean).join(" ");
}

/**
 * Segment-aware active check. A plain `startsWith` marks a route like `/orders/cost-rules`
 * active while you are on a similarly-prefixed sibling route (e.g. `/orders-quotes`), because
 * one string is a prefix of the other — match whole path segments instead.
 *
 * `exact` turns off descendant matching for a row that is itself an ancestor of
 * the rest of the nav (a Dashboard at `/admin` alongside `/admin/orders`). `/`
 * is always exact for the same reason — every path is a descendant of it.
 */
function isActive(pathname: string, href: string, exact?: boolean): boolean {
  if (exact || href === "/") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * `isActive` for a nav row, short-circuiting external rows to `false`.
 *
 * A row pointing at another application is never the current page, and its
 * `href` is an absolute URL that `usePathname()` cannot match anyway. Use this
 * rather than `isActive` at every call site that handles a `NavLinkItem` or
 * `NavChildItem` — including the group-expansion checks, or a group whose
 * children are all external would be evaluated against absolute URLs on every
 * route change for an answer that is structurally always false.
 */
function isRowActive(
  pathname: string,
  item: { href: string; exact?: boolean; external?: boolean },
): boolean {
  if (item.external) return false;
  return isActive(pathname, item.href, item.exact);
}

/**
 * The ONE href that is the current page: of every row that `isRowActive`,
 * the one with the longest href wins. Rows are active when `row.href ===
 * activeHref`, never by calling `isRowActive` on their own.
 *
 * Why: `isActive` is a descendant match, so `/campaigns` is active on
 * `/campaigns/settings` — and so is the Campaign Settings row. Two rows lit
 * for one page. That was patched row by row with `exact: true` (Quotes, Stock
 * cost, Checkout Admin, All platforms, Time & Cost Saved, Settings — six
 * times), and each new parent/child pair in the nav shipped with the same
 * bug until someone noticed. `exact` also cannot fix Campaigns: it must stay
 * active on `/campaigns/<id>` (which is not a row) while yielding to
 * `/campaigns/settings` (which is). Longest match does both without a flag.
 * `exact` is still honoured where set, but nothing new should need it.
 */
function resolveActiveHref(
  pathname: string,
  navItems: NavItem[],
  extraHrefs: (string | null | undefined)[],
): string | null {
  let best: string | null = null;
  const consider = (row: { href: string; exact?: boolean; external?: boolean }) => {
    if (!isRowActive(pathname, row)) return;
    if (best === null || row.href.length > best.length) best = row.href;
  };
  for (const item of navItems) {
    if (item.kind === "link") consider(item);
    else if (item.kind === "group") for (const child of item.children) consider(child);
  }
  for (const href of extraHrefs) if (href) consider({ href });
  return best;
}

// --- Inline SVGs (no lucide dependency; pass lucide icons in via the icon prop) ---

function IconMenu({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}
function IconX({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function IconChangelog({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}
function IconHelp({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
function IconExternal({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
function IconLogOut({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

// --- Nav rows ---

/** Show the tooltip for a row, or hide it with `null`. */
type OnTip = (text: string | null, el?: HTMLElement) => void;

/** Hover and keyboard-focus handlers for a row with a description. */
function tipHandlers(description: string | undefined, onTip: OnTip | undefined) {
  if (!description || !onTip) return {};
  return {
    "aria-description": description,
    // Pointer events filtered to a real mouse, not onMouseEnter. A touch tap fires a
    // synthetic mouseenter first; when that handler adds the tooltip to the page, iOS
    // Safari treats the tap as a "hover" and swallows the click, so every row needed
    // two taps on a phone. Touch users get descriptions through the in-menu switch.
    onPointerEnter: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "mouse") onTip(description, e.currentTarget);
    },
    onPointerLeave: () => onTip(null),
    onFocus: (e: React.FocusEvent<HTMLElement>) => onTip(description, e.currentTarget),
    onBlur: () => onTip(null),
  };
}

function RowLabel({ label, description, muted }: { label: string; description?: string; muted: string }) {
  return (
    <span className="min-w-0 text-left">
      <span className="block truncate">{label}</span>
      {description && <span className={cls("block text-xs font-normal", muted)}>{description}</span>}
    </span>
  );
}

function NavLinkRow({
  href,
  label,
  icon: Icon,
  active,
  nested,
  external,
  description,
  showDescription,
  onTip,
  onNavigate,
  accent,
}: {
  href: string;
  label: string;
  icon?: React.ElementType;
  active: boolean;
  nested?: boolean;
  external?: boolean;
  description?: string;
  showDescription?: boolean;
  onTip?: OnTip;
  onNavigate: () => void;
  accent: string;
}) {
  const className = cls(
    "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
    nested && "ml-3 py-1.5",
    active ? "text-white" : "text-slate-600 hover:bg-slate-100",
  );
  const activeStyle = active ? { backgroundColor: accent } : undefined;
  const tip = tipHandlers(description, showDescription ? undefined : onTip);
  const intent = useContext(IntentContext);

  const body = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" />}
      <RowLabel label={label} description={showDescription ? description : undefined} muted={active ? "text-white/80" : "text-slate-500"} />
      {external && (
        <>
          <IconExternal className="ml-auto h-3.5 w-3.5 shrink-0 opacity-60" />
          {/* The icon is decorative (aria-hidden), so the warning that this
              leaves the app has to reach screen readers some other way. */}
          <span className="sr-only">(opens in a new tab)</span>
        </>
      )}
    </>
  );

  // A plain anchor, not `next/link`: this is a full document navigation to a
  // different origin, so there is no client-side route to push and nothing for
  // the router to prefetch.
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onNavigate}
        className={className}
        style={activeStyle}
        {...tip}
      >
        {body}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={(e) => {
        onNavigate();
        intent?.go(href, e);
      }}
      // Screen readers get no signal from a background colour. Without this the
      // active row is indistinguishable from every other row.
      aria-current={active ? "page" : undefined}
      className={className}
      style={activeStyle}
      {...intentProps(intent, href, tip)}
    >
      {body}
    </Link>
  );
}

function NavGroupRow({
  item,
  activeHref,
  open,
  onToggle,
  showDescriptions,
  onTip,
  onNavigate,
  accent,
}: {
  item: NavGroupItem;
  activeHref: string | null;
  open: boolean;
  onToggle: () => void;
  showDescriptions: boolean;
  onTip: OnTip;
  onNavigate: () => void;
  accent: string;
}) {
  const hasActiveChild = item.children.some((c) => c.href === activeHref);
  const Icon = item.icon;

  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        {...tipHandlers(item.description, showDescriptions ? undefined : onTip)}
        className={cls(
          "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors",
          // A collapsed group still has to show that something inside it is active.
          hasActiveChild && !open
            ? "bg-slate-100 text-slate-900"
            : "text-slate-600 hover:bg-slate-100",
        )}
      >
        {Icon && <Icon className="h-4 w-4 shrink-0" />}
        <RowLabel label={item.label} description={showDescriptions ? item.description : undefined} muted="text-slate-500" />
        <IconChevronDown
          className={cls("ml-auto h-3.5 w-3.5 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="mt-0.5 space-y-0.5 border-l border-slate-200 pl-1">
          {item.children.map((child) => (
            <NavLinkRow
              key={child.href}
              href={child.href}
              label={child.label}
              icon={child.icon}
              nested
              external={child.external}
              description={child.description}
              showDescription={showDescriptions}
              onTip={onTip}
              active={child.href === activeHref}
              onNavigate={onNavigate}
              accent={accent}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// --- Main component ---

/**
 * Left-hand navigation sidebar — the default shell for all internal, multi-tenant,
 * and customer-facing apps across the estate. Changelog, Help, the signed-in email
 * and Sign out are pinned to the bottom regardless of what goes in `navItems`.
 *
 *   <LeftNav
 *     appName="Command Centre"
 *     navItems={NAV_ITEMS}
 *     userEmail={user.email}
 *     onSignOut={signOutAction}   // a server action
 *   />
 *
 * Icons: pass any `React.ElementType` on a nav entry's `icon` field — lucide-react
 * components work directly (`icon: LayoutDashboard`). This repo deliberately has no
 * lucide dependency; the six built-in chrome icons below are inline SVGs.
 *
 * Layout: on `md+` the sidebar is `fixed left-0` and the page content shifts right
 * (`md:pl-60` by default, or whatever matches `widthClassName`). Below `md` it is
 * off-canvas behind a sticky hamburger bar.
 */
export function LeftNav({
  appName,
  appInitial,
  navItems,
  userEmail,
  onSignOut,
  signOutHref,
  changelogHref = "/changelog",
  helpHref = "/help",
  homeHref = "/",
  widthClassName = "w-60",
  className,
  style,
  footer,
  accent = "#0f172a",
  prefetch = "auto",
}: LeftNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Resolved once per route change; every row compares against it. See
  // resolveActiveHref for why no row decides its own active state.
  const activeHref = useMemo(
    () => resolveActiveHref(pathname, navItems, [changelogHref, helpHref]),
    [pathname, navItems, changelogHref, helpHref],
  );

  /**
   * A group is open if you have explicitly toggled it; otherwise it follows the
   * current route, so the section you are in is always expanded — including after
   * a client-side navigation into a different section. Deriving it this way,
   * rather than seeding state once, is what keeps that working.
   */
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});

  const openFor = (g: NavGroupItem, ov: Record<string, boolean>) =>
    ov[g.label] ?? g.children.some((c) => c.href === activeHref);

  const groupOpen = (g: NavGroupItem) => openFor(g, overrides);

  // Read `prev` inside the updater rather than the captured `overrides`, so two
  // toggles in one render pass cannot drop one another.
  const toggleGroup = (g: NavGroupItem) =>
    setOverrides((prev) => ({ ...prev, [g.label]: !openFor(g, prev) }));

  const closeMobile = () => setMobileOpen(false);

  // A click in intent mode may land before anything was fetched, and on a phone
  // the drawer has already closed, so the bar is the only sign the tap worked.
  // It is pending only while we are still on the page the click was made from.
  const [pending, setPending] = useState<{ from: string } | null>(null);
  const navigating = pending !== null && pending.from === pathname;
  useEffect(() => {
    if (!pending) return;
    // Cleared once the page changes; the timeout covers a navigation that never does.
    const t = setTimeout(() => setPending(null), pending.from === pathname ? 10_000 : 0);
    return () => clearTimeout(t);
  }, [pending, pathname]);

  const warm = (href: string) => {
    if (href !== pathname) router.prefetch(href);
  };

  const intent: Intent | null =
    prefetch === "intent"
      ? {
          warm,
          hover: (href) => startDwell(() => warm(href)),
          leave: stopDwell,
          go: (href, e) => {
            // A modified click opens another tab: this one is not going anywhere.
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            // Only the query or hash differs: the path never changes, so the bar would have nothing to end it.
            if (href.split(/[?#]/)[0] === pathname) return;
            setPending({ from: pathname });
          },
        }
      : null;

  // The tooltip is drawn once, outside the sidebar: the nav list scrolls, which
  // would clip it, and the sidebar's transform would anchor a fixed element to
  // itself instead of the viewport.
  const [tip, setTip] = useState<{ text: string; top: number; left: number } | null>(null);
  const [showDescriptions, setShowDescriptions] = useState(false);
  const hasDescriptions = navItems.some(
    (i) => i.kind !== "section" && (i.description || (i.kind === "group" && i.children.some((c) => c.description))),
  );
  const onTip: OnTip = (text, el) => {
    if (!text || !el) return setTip(null);
    const box = el.getBoundingClientRect();
    setTip({ text, top: Math.min(box.top + box.height / 2, window.innerHeight - 48), left: (el.closest("aside") ?? el).getBoundingClientRect().right + 8 });
  };
  const initial = appInitial ?? appName.charAt(0).toUpperCase();

  // Escape closes the off-canvas drawer — a modal overlay you can only dismiss by
  // pointing at the backdrop is a keyboard trap.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <IntentContext.Provider value={intent}>
      {navigating && (
        <div role="progressbar" aria-label="Loading page" className="fixed inset-x-0 top-0 z-[70] h-0.5 animate-pulse" style={{ backgroundColor: accent }} />
      )}

      {/* Mobile top bar (hidden on md+) */}
      <div className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-sm md:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          className="rounded-md p-2 text-slate-600 hover:bg-slate-100"
        >
          <IconMenu className="h-5 w-5" />
        </button>
        <Link
          href={homeHref}
          onClick={(e) => {
            closeMobile();
            intent?.go(homeHref, e);
          }}
          {...intentProps(intent, homeHref)}
          className="truncate rounded-md py-1.5 text-sm font-semibold text-slate-900 hover:text-slate-700"
        >
          {appName}
        </Link>
      </div>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 md:hidden"
          onClick={closeMobile}
          aria-hidden
        />
      )}

      {/* Sidebar */}
      <aside
        aria-label={`${appName} navigation`}
        style={style}
        className={cls(
          // Every `border-*` here names its colour explicitly. Tailwind v4's
          // default border colour is `currentColor`, not v3's `gray-200`, so an
          // unqualified `border-r` renders black in one consumer and invisible
          // in another purely from that app's inherited text colour. Only repos
          // carrying the v3 compat shim looked right by accident.
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-slate-200 bg-white transition-transform md:translate-x-0",
          widthClassName,
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}
      >
        {/* App header */}
        <div className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-200 px-4">
          <Link
            href={homeHref}
            onClick={(e) => {
              closeMobile();
              intent?.go(homeHref, e);
            }}
            {...intentProps(intent, homeHref)}
            className="flex min-w-0 items-center gap-2"
          >
            <div
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {initial}
            </div>
            <span className="truncate text-sm font-semibold text-slate-900">{appName}</span>
          </Link>
          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close menu"
            className="ml-auto rounded-md p-2 text-slate-500 hover:bg-slate-100 md:hidden"
          >
            <IconX className="h-4 w-4" />
          </button>
        </div>

        {/* Main navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" onScroll={() => setTip(null)}>
          {hasDescriptions && (
            <button
              type="button"
              aria-pressed={showDescriptions}
              onClick={() => {
                setTip(null);
                setShowDescriptions((v) => !v);
              }}
              className="w-full rounded-md px-3 py-1 text-left text-xs text-slate-500 hover:bg-slate-100"
            >
              {showDescriptions ? "Hide descriptions" : "What's this?"}
            </button>
          )}
          {navItems.map((item) =>
            item.kind === "section" ? (
              <p
                key={`section-${item.label}`}
                className="mt-3 border-t border-slate-200 px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-slate-500 first:mt-0 first:border-t-0 first:pt-1"
              >
                {item.label}
              </p>
            ) : item.kind === "link" ? (
              <NavLinkRow
                key={item.href}
                href={item.href}
                label={item.label}
                icon={item.icon}
                external={item.external}
                description={item.description}
                showDescription={showDescriptions}
                onTip={onTip}
                active={item.href === activeHref}
                onNavigate={closeMobile}
                accent={accent}
              />
            ) : (
              <NavGroupRow
                key={item.label}
                item={item}
                activeHref={activeHref}
                open={groupOpen(item)}
                onToggle={() => {
                  setTip(null);
                  toggleGroup(item);
                }}
                showDescriptions={showDescriptions}
                onTip={onTip}
                onNavigate={closeMobile}
                accent={accent}
              />
            ),
          )}
        </nav>

        {/* Bottom: [footer] · Changelog · Help · Account */}
        <div className="shrink-0 border-t border-slate-200 p-3">
          {footer && <div className="pb-2">{footer}</div>}

          {(changelogHref || helpHref) && (
            <div className="space-y-0.5">
              {changelogHref && (
                <NavLinkRow
                  href={changelogHref}
                  label="Changelog"
                  icon={IconChangelog}
                  active={changelogHref === activeHref}
                  onNavigate={closeMobile}
                  accent={accent}
                />
              )}
              {helpHref && (
                <NavLinkRow
                  href={helpHref}
                  label="Help"
                  icon={IconHelp}
                  active={helpHref === activeHref}
                  onNavigate={closeMobile}
                  accent={accent}
                />
              )}
            </div>
          )}

          {(userEmail || onSignOut || signOutHref) && (
            <div className="mt-2 border-t border-slate-100 pt-2">
              {userEmail && (
                <p className="truncate px-3 pb-1.5 text-xs text-slate-400">{userEmail}</p>
              )}
              {signOutHref ? (
                <a
                  href={signOutHref}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
                >
                  <IconLogOut className="h-4 w-4 shrink-0" />
                  <span>Sign out</span>
                </a>
              ) : onSignOut ? (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
                >
                  <IconLogOut className="h-4 w-4 shrink-0" />
                  <span>Sign out</span>
                </button>
              ) : null}
            </div>
          )}
        </div>
      </aside>

      {tip && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[60] hidden max-w-64 -translate-y-1/2 rounded-md bg-slate-900 px-2.5 py-1.5 text-xs text-white shadow-lg md:block"
          style={{ top: tip.top, left: tip.left }}
        >
          {tip.text}
        </div>
      )}
    </IntentContext.Provider>
  );
}
