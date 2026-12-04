"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "../motion/SmoothScrollProvider";

const NAV_LINKS = [
  { label: "Pristup", href: "#pristup" },
  { label: "Oblasti rada", href: "#oblasti" },
  { label: "Tretmani", href: "#tretmani" },
  { label: "Edukacije", href: "#edukacije" },
];

export function SilkHeader() {
  const { scrollTo } = useSmoothScroll();
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Compositor-pure page scroll progress filament + scrolled elevation threshold
  useGSAP(
    () => {
      const progressEl = progressRef.current;
      if (!progressEl) return;

      const setScaleX = gsap.quickSetter(progressEl, "scaleX");
      let lastScrolled = false;

      const trigger = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          setScaleX(self.progress);
          const nextScrolled = self.scroll() > 36;
          if (nextScrolled !== lastScrolled) {
            lastScrolled = nextScrolled;
            setScrolled(nextScrolled);
          }
        },
      });

      return () => trigger.kill();
    },
    { scope: headerRef }
  );

  // Escape key & scroll lock when mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Asymmetric mobile curtain enter (360ms ease-out) / exit (200ms ease-in)
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set(drawer, {
        autoAlpha: open ? 1 : 0,
        clipPath: "inset(0% 0% 0% 0%)",
      });
      return;
    }

    if (open) {
      gsap.killTweensOf(drawer);
      gsap.set(drawer, { autoAlpha: 1 });
      gsap.fromTo(
        drawer,
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.36,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        drawer.querySelectorAll(".mobile-nav-item"),
        { y: 18, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.32,
          stagger: 0.045,
          ease: "power3.out",
          delay: 0.08,
        }
      );
    } else {
      gsap.killTweensOf(drawer);
      gsap.to(drawer, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(drawer, { autoAlpha: 0 });
        },
      });
    }
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[75] bg-[#EAE2D8] transition-shadow duration-300 ${
          scrolled
            ? "border-b border-[#1C1216]/10 shadow-[0_10px_32px_rgba(28,18,22,0.05)]"
            : "border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            aria-label="Donovan Aesthetics početna"
            className="flex items-center transition-opacity duration-200 hover:opacity-80"
          >
            <img
              src="/media/donovan-logo-dark.png"
              alt="2021 Donovan Aesthetics"
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>

          <nav aria-label="Glavna navigacija" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => go(e, item.href)}
                className="group relative py-1 text-[13px] font-normal tracking-[0.03em] text-[#5E4E54] transition-colors duration-200 hover:text-[#1C1216]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] origin-right scale-x-0 bg-[#8B435B] transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#kontakt"
              onClick={(e) => go(e, "#kontakt")}
              data-cursor="Zakaži"
              data-magnetic="0.18"
              className="btn-tactile hidden rounded-full bg-[#331824] px-5 py-2.5 text-xs font-medium tracking-[0.04em] text-[#F5EFEA] hover:bg-[#4B2436] sm:inline-flex"
            >
              <span className="btn-tactile-sheen" aria-hidden="true" />
              <span className="relative z-10">Zakaži konsultaciju</span>
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-atelier-drawer"
              aria-label={open ? "Zatvori meni" : "Otvori meni"}
              className="btn-tactile inline-flex h-10 items-center rounded-full border border-[#1C1216]/18 bg-[#F5EFEA]/70 px-4 text-xs font-medium text-[#1C1216] md:hidden"
            >
              {open ? "Zatvori" : "Meni"}
            </button>
          </div>
        </div>

        {/* Luminous Rose-Gold Scroll Progress Filament */}
        <div aria-hidden="true" className="pointer-events-none h-[1.5px] w-full overflow-hidden bg-transparent">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-[#8B435B]/75 will-change-transform"
          />
        </div>
      </header>

      {/* Always-mounted Mobile Curtain for True Asymmetric Enter & Exit Motion */}
      <div
        id="mobile-atelier-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobilna navigacija"
        aria-hidden={!open}
        className={`invisible fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[#331824] px-6 pt-28 pb-10 text-[#F5EFEA] opacity-0 md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <nav aria-label="Mobilni linkovi" className="flex flex-col gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={(e) => go(e, item.href)}
              className="mobile-nav-item font-editorial border-b border-[#F5EFEA]/12 pb-4 text-4xl font-light text-[#F5EFEA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mobile-nav-item space-y-4">
          <a
            href="#kontakt"
            tabIndex={open ? 0 : -1}
            onClick={(e) => go(e, "#kontakt")}
            className="btn-tactile flex w-full items-center justify-between rounded-full bg-[#F5EFEA] px-6 py-4 text-sm font-medium text-[#331824]"
          >
            <span>Zakaži termin ili edukaciju</span>
            <span aria-hidden="true">→</span>
          </a>
          <p className="text-xs text-[#F5EFEA]/68">
            Dr Marija Knežević, Novi Beograd (@dr.marija.donovan)
          </p>
        </div>
      </div>
    </>
  );
}
