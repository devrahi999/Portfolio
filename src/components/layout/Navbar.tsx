"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import {
  NAV_OFFSET,
  useSmoothScroll,
} from "@/components/providers/SmoothScroll";
import { useTheme } from "@/components/providers/ThemeProvider";
import { KineticLink, KineticText } from "@/components/ui/KineticLink";
import { cn } from "@/lib/cn";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo, stop, start } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  // A menu opened on another route closes itself once the path changes.
  const open = menuOpen && menuPath === pathname;
  const setOpen = useCallback(
    (next: boolean) => {
      setMenuOpen(next);
      setMenuPath(pathname);
    },
    [pathname],
  );

  const whatsapp = profile.contact.channels.whatsapp;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scrolling while the mobile drawer is open and close it on Escape.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      start();
    };
  }, [open, stop, start, setOpen]);

  /** Close the drawer immediately and release body + Lenis scroll. */
  const closeMenu = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
    start();
  }, [setOpen, start]);

  /**
   * Reliable section navigation:
   * 1. Close the mobile drawer and unlock body / Lenis scroll immediately.
   * 2. On a subpage, push "/#section" through the Next router so the
   *    SmoothScroll provider can finish the scroll once mounted.
   * 3. On "/", wait one frame after unlocking, then Lenis-scroll to the
   *    section with the fixed-navbar offset (native fallback lives in
   *    useSmoothScroll().scrollTo).
   */
  const handleNavClick = useCallback(
    (sectionId: string) => {
      setOpen(false);
      document.body.style.overflow = "";
      start();

      if (pathname !== "/") {
        router.push(`/#${sectionId}`);
        return;
      }

      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;
        scrollTo(target, { offset: NAV_OFFSET, duration: 1.1 });
      });
    },
    [pathname, router, scrollTo, setOpen, start],
  );

  const handleSectionLink = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    handleNavClick(sectionId);
  };

  const handleLogo = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      closeMenu();
      scrollTo(0);
    } else {
      closeMenu();
    }
  };

  const themeLabel =
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b",
        scrolled || open
          ? "border-line bg-bg"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          scroll={false}
          onClick={handleLogo}
          aria-label="Rahi Rahman — home"
          className="font-display text-[1.4rem] font-extrabold leading-none tracking-[-0.03em] text-fg"
        >
          {profile.logo}
          <span className="text-accent">.</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav aria-label="Primary">
            <ul className="flex items-center gap-7">
              {profile.nav.map((item) =>
                item.id === "contact" ? (
                  <li key={item.id}>
                    <KineticLink
                      href={whatsapp.href}
                      external
                      onClick={closeMenu}
                      className="text-[13.5px] font-medium text-fg"
                      textClassName="pb-[1px]"
                    >
                      {item.label}
                    </KineticLink>
                  </li>
                ) : (
                  <li key={item.id}>
                    <KineticLink
                      href={item.href}
                      onClick={(event) => handleSectionLink(event, item.id)}
                      className="text-[13.5px] font-medium text-fg"
                      textClassName="pb-[1px]"
                    >
                      {item.label}
                    </KineticLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun size={17} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          <KineticLink
            href={whatsapp.href}
            external
            onClick={closeMenu}
            swapClassName="text-on-accent"
            className="h-10 rounded-full bg-accent px-5 text-[13px] font-semibold text-on-accent hover:bg-accent-bright"
          >
            Let&apos;s Talk
          </KineticLink>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={themeLabel}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-fg"
          >
            {open ? (
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-40 flex flex-col justify-between overflow-y-auto bg-bg px-5 pb-10 pt-8 sm:px-8 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="flex flex-col border-t border-line">
                {profile.nav.map((item, index) => (
                  <li key={item.id} className="border-b border-line">
                    {item.id === "contact" ? (
                      <a
                        href={whatsapp.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                        className="group flex items-center justify-between py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] text-accent">
                            0{index + 1}
                          </span>
                          <KineticText className="font-display text-[1.9rem] font-bold leading-none tracking-[-0.02em] text-fg">
                            {item.label}
                          </KineticText>
                        </span>
                        <ArrowUpRight
                          size={22}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                        />
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        scroll={false}
                        onClick={(event) => handleSectionLink(event, item.id)}
                        className="group flex items-center justify-between py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-[11px] text-accent">
                            0{index + 1}
                          </span>
                          <KineticText className="font-display text-[1.9rem] font-bold leading-none tracking-[-0.02em] text-fg">
                            {item.label}
                          </KineticText>
                        </span>
                        <ArrowUpRight
                          size={22}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                        />
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 flex flex-col gap-6">
              <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent hover:bg-accent-bright"
              >
                <KineticText swapClassName="text-on-accent">
                  Let&apos;s Talk
                </KineticText>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <span>{profile.location.label}</span>
                <a href={`mailto:${profile.email}`} className="hover:text-accent">
                  {profile.email}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
