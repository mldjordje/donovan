"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EDUCATION_MOMENTS } from "@/data/donovanContent";
import { useSmoothScroll } from "../motion/SmoothScrollProvider";
import { StudioLightCanvas } from "../motion/StudioLightCanvas";

export function VelvetEducationTheatre() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".velvet-narrator-reveal",
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          stagger: 0.085,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".edu-moment-frame").forEach((frame) => {
        const archBox = frame.querySelector<HTMLElement>(".edu-arch-box");
        const img = frame.querySelector<HTMLElement>("img");
        const copy = frame.querySelector<HTMLElement>(".edu-moment-copy");

        if (archBox) {
          gsap.fromTo(
            archBox,
            {
              clipPath: "inset(14% 0% 0% 0% round 180px 180px 16px 16px)",
              autoAlpha: 0,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 180px 180px 16px 16px)",
              autoAlpha: 1,
              duration: 1.1,
              ease: "power4.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 22, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              delay: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.08, filter: "brightness(0.86)" },
            {
              yPercent: 8,
              scale: 1.08,
              filter: "brightness(1.03)",
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="edukacije"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-x-clip bg-[#331824] py-28 text-[#F5EFEA] sm:py-36 lg:py-44"
    >
      {/* Top Rim Light Separating Silk Index from Velvet Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-[linear-gradient(90deg,transparent,rgba(230,200,210,0.35),transparent)]"
      />

      {/* Theatrical Warm Champagne-Rose Stage Spotlight Canvas */}
      <StudioLightCanvas variant="velvet" />

      <div className="relative z-10 mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Columns: Sticky Founder & Educator Story */}
          <div className="lg:col-span-5">
            <div className="space-y-7 lg:sticky lg:top-28">
              <p className="velvet-narrator-reveal text-xs font-medium tracking-[0.14em] text-[#E6C8D2] uppercase">
                Edukacije i stručni integritet
              </p>

              <h2 className="velvet-narrator-reveal font-editorial text-display-section font-light text-[#F5EFEA]">
                Znanje koje se prenosi iz kliničke prakse, ne sa slajdova.
              </h2>

              <p className="velvet-narrator-reveal text-pretty-copy text-base leading-relaxed font-light text-[#F5EFEA]/82">
                Dr Marija Knežević je akademski specijalista dr med. iz oblasti
                dermatopatologije i zvanični edukator za{" "}
                <strong className="font-medium text-[#F5EFEA]">
                  Vector Medical Srbija
                </strong>
                . Redovno izlaže sopstvene kliničke prikaze na nacionalnim i
                međunarodnim kongresima estetske, regenerativne i metaboličke medicine.
              </p>

              {/* Warm Rim-Lit Portrait Badge of Dr Marija */}
              <div className="velvet-narrator-reveal flex items-center gap-4 border-t border-b border-[#F5EFEA]/14 py-5">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full ring-1 ring-[#E6C8D2]/35">
                  <img
                    src="/media/marija-portrait-smile.jpg"
                    alt="Dr Marija Knežević"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-editorial text-xl text-[#F5EFEA]">
                    Dr Marija Knežević
                  </p>
                  <p className="text-xs text-[#E6C8D2]">
                    Spec. dermatopatologije i edukator estetske medicine
                  </p>
                </div>
              </div>

              <div className="velvet-narrator-reveal pt-2">
                <a
                  href="#kontakt"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#kontakt");
                  }}
                  data-cursor="Edukacija"
                  data-magnetic="0.18"
                  className="btn-tactile group inline-flex items-center gap-3 rounded-full bg-[#F5EFEA] px-7 py-4 text-xs font-medium tracking-[0.05em] text-[#331824] hover:bg-[#EAE2D8]"
                >
                  <span className="relative z-10">Prijavi se za edukaciju lekara</span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Staggered Rim-Lit Real Documentary Photography */}
          <div className="space-y-16 lg:col-span-7 lg:space-y-24">
            {EDUCATION_MOMENTS.map((item, idx) => (
              <article
                key={item.title}
                className={`edu-moment-frame ${
                  idx % 2 === 1 ? "lg:pl-16" : "lg:pr-12"
                }`}
              >
                <div
                  data-cursor="Akademija"
                  className="edu-arch-box velvet-arch-lit group-sheen relative aspect-[4/5] w-full overflow-hidden rounded-t-[180px] rounded-b-2xl bg-[#24111A] will-change-[clip-path]"
                >
                  <div className="specular-sheen" aria-hidden="true" />
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover object-top will-change-transform"
                  />
                </div>

                <div className="edu-moment-copy mt-6 space-y-2">
                  <p className="text-xs font-medium tracking-[0.1em] text-[#E6C8D2] uppercase">
                    {item.context}
                  </p>
                  <h3 className="font-editorial text-3xl font-light text-[#F5EFEA] sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="text-pretty-copy max-w-[52ch] pt-1 text-sm leading-relaxed font-light text-[#F5EFEA]/80 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
