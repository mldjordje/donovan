"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useSmoothScroll } from "../motion/SmoothScrollProvider";
import { StudioLightCanvas } from "../motion/StudioLightCanvas";

export function CoutureHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const giantWordRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitArchRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const portraitSheenRef = useRef<HTMLDivElement>(null);
  const floatingMacroRef = useRef<HTMLDivElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isCoarse = window.matchMedia("(pointer: coarse)").matches;

      if (reduceMotion) return;

      // Choreographed Hero Entrance (Synced with SilkIrisPreloader curtain release)
      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: "power4.out" },
      });

      intro
        .fromTo(
          giantWordRef.current,
          { yPercent: 38, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.3 }
        )
        .fromTo(
          portraitArchRef.current,
          {
            clipPath: "inset(14% 4% 0% 4% round 240px 240px 16px 16px)",
            autoAlpha: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 240px 240px 16px 16px)",
            autoAlpha: 1,
            duration: 1.35,
          },
          "-=1.1"
        )
        .fromTo(
          portraitImgRef.current,
          { scale: 1.09, filter: "brightness(1.08)" },
          { scale: 1, filter: "brightness(1)", duration: 1.45 },
          "<"
        )
        .fromTo(
          portraitSheenRef.current,
          { xPercent: -125 },
          { xPercent: 125, duration: 1.25, ease: "power3.inOut" },
          "-=1.05"
        )
        .fromTo(
          ".hero-line-inner",
          { yPercent: 112, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.0, stagger: 0.09 },
          "-=1.15"
        )
        .fromTo(
          ".hero-meta-reveal",
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.075 },
          "-=0.82"
        )
        .fromTo(
          floatingMacroRef.current,
          { y: 34, scale: 0.96, autoAlpha: 0 },
          { y: 0, scale: 1, autoAlpha: 1, duration: 1.1 },
          "-=0.88"
        );

      let hasPlayed = false;
      const playIntro = () => {
        if (hasPlayed) return;
        hasPlayed = true;
        intro.play();
      };

      window.addEventListener("donovan:curtain-open", playIntro, { once: true });
      const safetyCall = gsap.delayedCall(1.15, playIntro);

      // Multi-plane 3D scroll depth separation
      const scrubTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      scrubTl
        .to(giantWordRef.current, { yPercent: 36, ease: "none" }, 0)
        .to(portraitWrapRef.current, { yPercent: 10, ease: "none" }, 0)
        .to(floatingMacroRef.current, { yPercent: -30, ease: "none" }, 0)
        .to(copyColRef.current, { yPercent: -10, ease: "none" }, 0);

      // Subtle Pointer-Reactive Studio Depth (Desktop Fine Pointers Only)
      let cleanupMouse = () => {};
      if (!isCoarse) {
        const mastheadX = gsap.quickTo(giantWordRef.current, "x", {
          duration: 0.85,
          ease: "power3.out",
        });
        const portraitX = gsap.quickTo(portraitArchRef.current, "x", {
          duration: 0.75,
          ease: "power3.out",
        });
        const portraitY = gsap.quickTo(portraitArchRef.current, "y", {
          duration: 0.75,
          ease: "power3.out",
        });
        const macroX = gsap.quickTo(floatingMacroRef.current, "x", {
          duration: 0.65,
          ease: "power3.out",
        });
        const macroY = gsap.quickTo(floatingMacroRef.current, "y", {
          duration: 0.65,
          ease: "power3.out",
        });

        const onMove = (e: PointerEvent) => {
          const rect = section.getBoundingClientRect();
          const cx = e.clientX - (rect.left + rect.width / 2);
          const cy = e.clientY - (rect.top + rect.height / 2);

          mastheadX(cx * -0.014);
          portraitX(cx * 0.016);
          portraitY(cy * 0.014);
          macroX(cx * 0.032);
          macroY(cy * 0.028);
        };

        const onLeave = () => {
          mastheadX(0);
          portraitX(0);
          portraitY(0);
          macroX(0);
          macroY(0);
        };

        section.addEventListener("pointermove", onMove, { passive: true });
        section.addEventListener("pointerleave", onLeave, { passive: true });
        cleanupMouse = () => {
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }

      return () => {
        window.removeEventListener("donovan:curtain-open", playIntro);
        safetyCall.kill();
        cleanupMouse();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#EAE2D8] pt-24 pb-12 sm:pt-28 lg:pt-32"
    >
      {/* Plane 0: Sunlit Novi Beograd Atelier Venetian Window Light & Caustics */}
      <StudioLightCanvas variant="daylight" />

      {/* Plane 1 (Back): Monumental Magazine Masthead Behind Portrait */}
      <div
        ref={giantWordRef}
        aria-hidden="true"
        className="pointer-events-none relative z-[1] mx-auto max-w-[1520px] px-4 select-none will-change-transform sm:px-8 lg:px-12"
      >
        <p className="font-editorial text-masthead text-center font-light text-[#1C1216]/[0.13]">
          DONOVAN
        </p>
      </div>

      {/* Foreground 12-Column Editorial Cover Composition */}
      <div className="relative z-10 mx-auto -mt-6 grid max-w-[1480px] grid-cols-1 items-end gap-10 px-5 sm:-mt-14 sm:px-8 lg:-mt-28 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left 5 Columns: Masked Split-Line Editorial Statement + Actions */}
        <div ref={copyColRef} className="order-2 pb-4 lg:order-1 lg:col-span-5 lg:pb-12">
          <p className="hero-meta-reveal text-xs font-medium tracking-[0.12em] text-[#8B435B] uppercase">
            Dr Marija Knežević, Novi Beograd
          </p>

          <h1 className="font-editorial text-display-hero mt-4 font-normal text-[#1C1216]">
            <span className="motion-line-mask">
              <span className="motion-line hero-line-inner">
                Prirodna mera lepote,
              </span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line hero-line-inner">
                vođena znanjem
              </span>
            </span>
            <span className="motion-line-mask">
              <span className="motion-line hero-line-inner italic text-[#331824]">
                o koži.
              </span>
            </span>
          </h1>

          <p className="hero-meta-reveal text-pretty-copy mt-5 max-w-[44ch] text-base leading-relaxed font-light text-[#5E4E54] sm:text-[17px]">
            Akademski specijalista dr med. iz oblasti dermatopatologije i edukator
            estetske i anti-aging medicine. Preko 1.000 intervencija posvećenih
            zdravom tkivu, sigurnoj anatomiji i rezultatu koji liči na vas.
          </p>

          <div className="hero-meta-reveal mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#kontakt"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#kontakt");
              }}
              data-cursor="Zakaži"
              data-magnetic="0.2"
              className="btn-tactile group inline-flex items-center gap-3 rounded-full bg-[#331824] px-7 py-4 text-xs font-medium tracking-[0.06em] text-[#F5EFEA] hover:bg-[#4B2436]"
            >
              <span className="btn-tactile-sheen" aria-hidden="true" />
              <span className="relative z-10">Zakaži konsultaciju</span>
              <span
                aria-hidden="true"
                className="relative z-10 inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <a
              href="#oblasti"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#oblasti");
              }}
              className="group relative pb-1 text-xs font-medium tracking-[0.05em] text-[#1C1216] transition-colors duration-200 hover:text-[#8B435B]"
            >
              <span>Pogledaj oblasti rada</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[#1C1216]/35 transition-colors duration-200 group-hover:bg-[#8B435B]"
              />
            </a>
          </div>

          {/* Authentic Credentials Line */}
          <ul
            aria-label="Stručne reference"
            className="hero-meta-reveal tabular-nums mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#1C1216]/12 pt-5 text-xs text-[#5E4E54]"
          >
            <li>Spec. dermatopatologije</li>
            <li className="border-l border-[#8B435B]/40 pl-6">Vector Medical edukator</li>
            <li className="border-l border-[#8B435B]/40 pl-6">1.000+ intervencija</li>
          </ul>
        </div>

        {/* Center 4 Columns: Sunlit Rim-Lit Arch Studio Portrait */}
        <div
          ref={portraitWrapRef}
          className="order-1 mx-auto w-full max-w-[460px] will-change-transform lg:order-2 lg:col-span-4 lg:max-w-none"
        >
          <div
            ref={portraitArchRef}
            className="studio-arch-lit group-sheen relative aspect-[3/4] w-full overflow-hidden rounded-t-[240px] rounded-b-[16px] will-change-transform"
          >
            <img
              ref={portraitImgRef}
              src="/media/marija-portrait-editorial.jpg"
              alt="Dr Marija Knežević, Donovan Aesthetics"
              className="h-full w-full object-cover object-top will-change-transform"
            />

            {/* Intro & Hover Specular Glass Sheen */}
            <div ref={portraitSheenRef} className="specular-sheen" aria-hidden="true" />

            {/* Soft studio bottom melt */}
            <div
              aria-hidden="true"
              className="scrim-portrait-melt pointer-events-none absolute inset-x-0 bottom-0 h-24"
            />
          </div>
        </div>

        {/* Right 3 Columns: Floating Counter-Parallax Macro Detail */}
        <div
          ref={floatingMacroRef}
          className="order-3 hidden flex-col items-end justify-end pb-12 will-change-transform lg:col-span-3 lg:flex"
        >
          <button
            type="button"
            data-cursor="Prirodno"
            onClick={() => scrollTo("#oblasti")}
            className="studio-arch-lit group-sheen group relative w-54 cursor-pointer overflow-hidden rounded-[22px] bg-[#F5EFEA]/95 p-2.5 text-left"
          >
            <div className="specular-sheen" aria-hidden="true" />
            <div className="aspect-[3/4] overflow-hidden rounded-[14px]">
              <img
                src="/media/editorial-macro-lips.jpg"
                alt="Prirodna kontura i hidratacija usana"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>
            <p className="mt-2.5 px-1 text-[11px] leading-snug text-[#5E4E54]">
              Autorska kontura usana i poštovanje prirodne mimike.
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
