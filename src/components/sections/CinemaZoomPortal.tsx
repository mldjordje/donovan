"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

export function CinemaZoomPortal() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const innerImgRef = useRef<HTMLImageElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const leftHeadlineRef = useRef<HTMLSpanElement>(null);
  const rightHeadlineRef = useRef<HTMLSpanElement>(null);
  const captionOverlayRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const mobileArchRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=175%",
            pin: stageRef.current,
            anticipatePin: 1,
            scrub: 0.85,
          },
        });

        tl.to(
          leftHeadlineRef.current,
          { xPercent: -72, autoAlpha: 0, filter: "blur(5px)", ease: "none" },
          0
        )
          .to(
            rightHeadlineRef.current,
            { xPercent: 72, autoAlpha: 0, filter: "blur(5px)", ease: "none" },
            0
          )
          .fromTo(
            portalRef.current,
            {
              clipPath: "inset(18% 33% 18% 33% round 220px 220px 20px 20px)",
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
              ease: "none",
            },
            0
          )
          .fromTo(
            innerImgRef.current,
            { scale: 1.16, filter: "brightness(0.86) contrast(1.03)" },
            { scale: 1, filter: "brightness(1.02) contrast(1)", ease: "none" },
            0
          )
          .fromTo(
            sheenRef.current,
            { xPercent: -130, autoAlpha: 0.9 },
            { xPercent: 130, autoAlpha: 0, ease: "none" },
            0.05
          )
          .fromTo(
            ruleRef.current,
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, ease: "power2.out", duration: 0.35 },
            0.34
          )
          .fromTo(
            captionOverlayRef.current,
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.45 },
            0.36
          );
      });

      mm.add("(max-width: 1023px)", () => {
        if (!mobileArchRef.current) return;
        gsap.fromTo(
          mobileArchRef.current,
          { y: 28, autoAlpha: 0, scale: 0.97 },
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mobileArchRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="pristup"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#F5EFEA]"
    >
      {/* Desktop GPU Clip-Path Expanding Cinema Portal with Daylight Exposure Bloom */}
      <div
        ref={stageRef}
        className="relative hidden h-[100svh] w-full items-center justify-center overflow-hidden lg:flex"
      >
        <div className="pointer-events-none absolute inset-x-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-12">
          <span
            ref={leftHeadlineRef}
            className="font-editorial text-5xl font-light text-[#1C1216] will-change-transform xl:text-6xl"
          >
            Fejk trendovi
          </span>
          <span
            ref={rightHeadlineRef}
            className="font-editorial text-5xl font-light italic text-[#8B435B] will-change-transform xl:text-6xl"
          >
            ili tvoja lepota?
          </span>
        </div>

        <div
          ref={portalRef}
          className="studio-arch-lit absolute inset-0 z-10 overflow-hidden will-change-[clip-path] [clip-path:inset(18%_33%_18%_33%_round_220px_220px_20px_20px)] motion-reduce:[clip-path:none]"
        >
          <img
            ref={innerImgRef}
            src="/media/editorial-atelier-suite.jpg"
            alt="Topao minimalistički ambijent ordinacije Donovan Aesthetics"
            className="h-full w-full object-cover will-change-transform"
          />

          {/* Aperture Opening Specular Sunlight Sweep */}
          <div ref={sheenRef} className="specular-sheen" aria-hidden="true" />

          <div aria-hidden="true" className="scrim-portal-desktop absolute inset-0" />

          <div
            ref={captionOverlayRef}
            className="absolute inset-x-0 bottom-0 mx-auto max-w-[1280px] px-12 pb-16 text-[#F5EFEA] opacity-0 motion-reduce:opacity-100"
          >
            <div className="mb-5 h-[1px] w-24 overflow-hidden bg-[#F5EFEA]/20">
              <div ref={ruleRef} className="h-full w-full origin-left bg-[#E6C8D2]" />
            </div>

            <p className="text-xs font-medium tracking-[0.14em] text-[#E6C8D2] uppercase">
              Filozofija rada, Donovan Aesthetics
            </p>
            <h2 className="font-editorial mt-3 max-w-[24ch] text-5xl leading-[1.06] font-light">
              Najlepša estetska intervencija je ona posle koje vam kažu da izgledate odmorno, nikada „urađeno“.
            </h2>
            <p className="text-pretty-copy mt-4 max-w-[58ch] text-base leading-relaxed font-light text-[#F5EFEA]/84">
              Svaki pregled počinje iskrenim razgovorom, procenom kvaliteta kože i
              pravom lekara da kaže „ne“ kada dodatni mililitar nije u interesu vašeg lica.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Full-Bleed Lit Arch Scene */}
      <div className="px-5 py-20 sm:px-8 lg:hidden">
        <div className="mb-8">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8B435B] uppercase">
            Fejk ili prirodna lepota?
          </p>
          <h2 className="font-editorial mt-2 text-3xl leading-[1.08] font-normal text-[#1C1216] sm:text-4xl">
            Najlepša intervencija je ona posle koje vam kažu da izgledate odmorno.
          </h2>
        </div>

        <div
          ref={mobileArchRef}
          className="studio-arch-lit relative aspect-[4/5] w-full overflow-hidden rounded-t-[180px] rounded-b-2xl"
        >
          <img
            src="/media/editorial-atelier-suite.jpg"
            alt="Ambijent Donovan Aesthetics"
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className="scrim-portal-mobile absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-[#F5EFEA]">
            <p className="text-pretty-copy text-sm leading-relaxed font-light text-[#F5EFEA]/92">
              Svaki pregled počinje procenom kvaliteta tkiva i pravom lekara da kaže
              „ne“ kada dodatni volumen nije u interesu vašeg lica.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
