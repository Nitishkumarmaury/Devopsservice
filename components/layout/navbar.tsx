"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, ChevronDown, Menu, X } from "lucide-react";
import { LogoutButton } from "@/components/auth/logout-button";
import { Logo } from "@/components/cos/bits";
import { ServiceIcon } from "@/components/services/service-icon";
import { services } from "@/data/services";
import { consultationHref, navItems } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/lib/hooks/use-interaction-capabilities";

const serviceLinks = services.map((service) => ({
  title: service.shortTitle,
  description: service.description,
  href: `/services/${service.slug}`,
  icon: service.icon,
}));

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar({ isAuthenticated = false }: Readonly<{ isAuthenticated?: boolean }>) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);
  const scrollLockRef = useRef<number | null>(null);
  const isTouchDevice = useIsTouchDevice();
  const reduceMotion = usePrefersReducedMotion();
  const servicesActive = isActivePath(pathname, "/services") || serviceLinks.some((service) => isActivePath(pathname, service.href));
  const closeMobileMenu = useCallback(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, []);

  useEffect(() => {
    let frame = 0;
    let maxScroll = 1;

    const calculateMaxScroll = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const update = () => {
      frame = 0;
      const nextScrolled = window.scrollY > 12;
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    const handleResize = () => {
      calculateMaxScroll();
      scheduleUpdate();
    };

    calculateMaxScroll();
    update();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
        setServicesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeMobileMenu]);

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const { style } = document.body;
    const previous = {
      left: style.left,
      overflow: style.overflow,
      position: style.position,
      right: style.right,
      top: style.top,
      width: style.width,
    };

    scrollLockRef.current = scrollY;
    style.position = "fixed";
    style.top = `-${scrollY}px`;
    style.left = "0";
    style.right = "0";
    style.width = "100%";
    style.overflow = "hidden";

    return () => {
      style.position = previous.position;
      style.top = previous.top;
      style.left = previous.left;
      style.right = previous.right;
      style.width = previous.width;
      style.overflow = previous.overflow;
      window.scrollTo(0, scrollLockRef.current ?? scrollY);
      scrollLockRef.current = null;
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:top-4">
      <div
        className={cn(
          "glass-dark relative mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 rounded-full py-2 pl-3 pr-2 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
          scrolled ? "scale-[0.97] shadow-[0_12px_32px_-16px_rgb(0_0_0/0.55)]" : "",
        )}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-0 h-px overflow-hidden rounded-full">
          <div ref={progressRef} className="h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-[#a5a0ff] to-transparent will-change-transform" />
        </div>
        <Link
          href="/"
          aria-label="CloudOpsync home"
          onClick={() => {
            closeMobileMenu();
            if (pathname === "/") {
              window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
            }
          }}
          className="flex shrink-0 items-center rounded-full px-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5a0ff]"
        >
          <Logo className="max-sm:gap-2 max-sm:[&>span:last-child]:text-[17px]" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) =>
            item.label === "Services" ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => {
                  if (!isTouchDevice) setServicesOpen(true);
                }}
                onMouseLeave={() => {
                  if (!isTouchDevice) setServicesOpen(false);
                }}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-haspopup="menu"
                  onFocus={() => setServicesOpen(true)}
                  onClick={() => setServicesOpen((value) => !value)}
                  className={cn(
                    "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]",
                    servicesActive ? "bg-white/[0.08] text-white" : "text-night-muted",
                  )}
                >
                  Services
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", servicesOpen ? "rotate-180" : "")} aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {servicesOpen ? (
                    <motion.div
                      role="menu"
                      onMouseEnter={() => {
                        if (!isTouchDevice) setServicesOpen(true);
                      }}
                      onMouseLeave={() => {
                        if (!isTouchDevice) setServicesOpen(false);
                      }}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                      exit={reduceMotion ? undefined : { opacity: 0, y: 8 }}
                      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                      className="absolute left-1/2 top-[calc(100%+0.9rem)] z-[80] flex h-[calc(100dvh-7.5rem)] max-h-[44rem] w-[640px] max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col overflow-hidden rounded-card border border-white/[0.14] bg-night-1 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_34px_90px_-20px_rgb(0_0_0/0.7)]"
                    >
                      <p className="flex items-center gap-2 px-2 pb-2 pt-1 font-mono text-xs uppercase tracking-[0.04em] text-night-muted">
                        <span aria-hidden="true" className="anim-breathe inline-block size-2 rounded-full bg-ok" />{" "}
                        Services
                      </p>
                      <div className="min-h-0 flex-1 overflow-y-scroll overscroll-contain pr-1 [scrollbar-gutter:stable]">
                        <div className="grid gap-2 sm:grid-cols-2">
                          {serviceLinks.map((service) => (
                            <Link
                              key={service.href}
                              role="menuitem"
                              href={service.href}
                              onClick={() => setServicesOpen(false)}
                              className="spotlight group grid min-w-0 grid-cols-[2.25rem_1fr] gap-3 rounded-chip border border-night-line bg-night-2/60 px-3 py-2.5 transition hover:border-[#635bff]/40 hover:bg-night-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]"
                            >
                              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-chip bg-gradient-to-br from-[#b9b4ff] via-[#8f88ff] to-[#6c63ff] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]">
                                <ServiceIcon icon={service.icon} />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-sm font-semibold text-white">{service.title}</span>
                                <span className="mt-0.5 block truncate text-xs leading-5 text-night-muted">{service.description}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <Link
                        href="/services"
                        role="menuitem"
                        onClick={() => setServicesOpen(false)}
                        className="btn-sheen mt-2 flex shrink-0 items-center justify-center rounded-full bg-brand px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]"
                      >
                        View all services
                      </Link>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setServicesOpen(false)}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-150 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]",
                  isActivePath(pathname, item.href) ? "bg-white/[0.08] text-white" : "text-night-muted",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden shrink-0 items-center gap-1 xl:flex">
          {isAuthenticated && <LogoutButton />}
          <Link
            href={consultationHref}
            className="btn-sheen inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full bg-brand px-4 text-[13px] font-medium text-white transition-colors duration-150 hover:bg-brand-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Consultation
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() =>
            setOpen((value) => {
              if (value) setMobileServicesOpen(false);
              return !value;
            })
          }
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] text-white transition hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff] xl:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile primary"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            className="mobile-navigation-panel glass-dark mx-auto mt-3 max-w-[1120px] overflow-y-auto overscroll-contain touch-pan-y rounded-card px-4 py-4 xl:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) =>
                item.label === "Services" ? (
                  <div key={item.href} className="rounded-chip border border-night-line bg-night-2/60">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((value) => !value)}
                      className="flex min-h-11 w-full items-center justify-between px-3 py-3 text-left text-base font-medium text-white"
                    >
                      Services
                      <ChevronDown className={cn("h-4 w-4 transition", mobileServicesOpen ? "rotate-180" : "")} aria-hidden="true" />
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileServicesOpen ? (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.2, 0, 0, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="max-h-[50dvh] overflow-y-auto overscroll-contain touch-pan-y px-2 pb-2">
                            <div className="grid gap-1">
                              <Link
                                href="/services"
                                onClick={closeMobileMenu}
                                className="flex min-h-11 items-center rounded-chip px-3 py-2 text-sm font-semibold text-[#a5a0ff] hover:bg-white/[0.06]"
                              >
                                View all services
                              </Link>
                              {serviceLinks.map((service) => (
                                <Link
                                  key={service.href}
                                  href={service.href}
                                  onClick={closeMobileMenu}
                                  className="flex min-h-11 items-center rounded-chip px-3 py-2 text-sm text-night-muted hover:bg-white/[0.06] hover:text-white"
                                >
                                  {service.title}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={cn(
                      "flex min-h-11 items-center rounded-chip px-3 py-3 text-base font-medium transition hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5a0ff]",
                      isActivePath(pathname, item.href) ? "bg-white/[0.08] text-white" : "text-night-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <Link
                href={consultationHref}
                onClick={closeMobileMenu}
                className="btn-sheen mt-3 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand text-[15px] font-medium text-white shadow-[0_8px_24px_rgb(99_91_255/0.45)] hover:bg-brand-hover"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                Book a Consultation
              </Link>
              {isAuthenticated && <LogoutButton className="mt-2 w-full" />}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
