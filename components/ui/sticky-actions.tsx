"use client";

import { IntentLink as Link } from "@/components/ui/intent-link";
import { useEffect, useState } from "react";
import { CalendarCheck, MessageCircle, Users } from "lucide-react";
import { consultationHref, siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Floating contact actions. They appear once the visitor scrolls past the first screen, so they never cover the
 * hero's own calls to action. Phones get one slim dock at the bottom; larger screens a compact pill set.
 * CSS transitions only.
 */
export function StickyActions() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const state = shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0";

  return (
    <>
      {/* Phones: one slim dock */}
      <div
        className={cn(
          "glass-dark fixed inset-x-3 bottom-3 z-[60] flex items-center gap-2 rounded-full p-1.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)] sm:hidden",
          state,
        )}
        aria-hidden={!shown}
      >
        <Link
          href={consultationHref}
          tabIndex={shown ? 0 : -1}
          className="btn-sheen inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand text-sm font-medium text-white"
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          Book a free consultation
        </Link>
        <a
          href={siteConfig.whatsappContactUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={shown ? 0 : -1}
          aria-label={`Chat on WhatsApp (${siteConfig.phone})`}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
      </div>

      {/* Larger screens: compact pill set in the corner */}
      <div
        className={cn(
          "fixed bottom-6 right-6 z-[60] hidden items-center gap-2 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.2,0,0,1)] sm:flex",
          state,
        )}
        aria-hidden={!shown}
      >
        <a
          href={siteConfig.whatsappGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={shown ? 0 : -1}
          title="Join WhatsApp Group"
          aria-label="Join WhatsApp Group"
          className="glass-dark grid size-12 place-items-center rounded-full text-[#25D366] transition hover:bg-night-2"
        >
          <Users className="size-5" aria-hidden="true" />
        </a>
        <Link
          href={consultationHref}
          tabIndex={shown ? 0 : -1}
          className="btn-sheen inline-flex h-12 items-center gap-2 rounded-full bg-brand px-5 text-sm font-medium text-white shadow-[0_8px_24px_rgb(99_91_255/0.5)] transition-colors hover:bg-brand-hover"
        >
          <CalendarCheck className="size-4" aria-hidden="true" />
          Free consultation
        </Link>
        <a
          href={siteConfig.whatsappContactUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={shown ? 0 : -1}
          title={`Chat on WhatsApp (${siteConfig.phone})`}
          aria-label={`Chat on WhatsApp (${siteConfig.phone})`}
          className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition hover:-translate-y-0.5"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
