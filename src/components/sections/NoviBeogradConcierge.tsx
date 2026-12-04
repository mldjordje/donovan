"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

type Mode = "patient" | "doctor";

const PATIENT_CHOICES = [
  "Kontura i hidratacija usana",
  "Botoks, kolagen ili skinboosteri",
  "Topljenje starog filera (hijaluronidaza)",
  "Medicinski program mršavljenja",
  "Prva dijagnostička konsultacija",
];

const DOCTOR_CHOICES = [
  "Individualna edukacija 1-na-1",
  "Kolagen stimulatori i hijaluronski fileri",
  "Klinička anatomija arterija i bezbednost",
];

export function NoviBeogradConcierge() {
  const footerRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<Mode>("patient");
  const [topic, setTopic] = useState(PATIENT_CHOICES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".concierge-reveal",
        { y: 28, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef }
  );

  const switchMode = (next: Mode) => {
    setMode(next);
    setSent(false);
    setErrorMsg("");
    setTopic(next === "patient" ? PATIENT_CHOICES[0] : DOCTOR_CHOICES[0]);
  };

  const choices = mode === "patient" ? PATIENT_CHOICES : DOCTOR_CHOICES;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Unesite vaše ime i prezime kako bismo vas kontaktirali.");
      nameInputRef.current?.focus();
      return;
    }
    if (!phone.trim()) {
      setErrorMsg("Unesite broj telefona (Viber ili WhatsApp) za dogovor oko termina.");
      phoneInputRef.current?.focus();
      return;
    }
    setErrorMsg("");
    setSent(true);
  };

  return (
    <footer
      id="kontakt"
      ref={footerRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#F5EFEA] pt-24 pb-14 text-[#1C1216] sm:pt-32"
    >
      {/* Warm Sunlit Top Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[linear-gradient(180deg,rgba(255,252,248,0.8)_0%,rgba(245,239,234,0)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left 5 Columns: Direct Invitation & Real Social Channels */}
          <div className="concierge-reveal flex flex-col justify-between space-y-10 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] text-[#8B435B] uppercase">
                Zakazivanje, Novi Beograd
              </p>
              <h2 className="font-editorial text-display-section mt-3 font-normal text-[#1C1216]">
                Započnimo razgovor o vašem licu.
              </h2>
              <p className="text-pretty-copy mt-5 max-w-[42ch] text-base leading-relaxed font-light text-[#5E4E54]">
                Bilo da dolazite prvi put, želite korekciju prethodnog rada ili se
                prijavljujete za individualnu edukaciju lekara, svaki termin se
                planira posvećeno i bez žurbe.
              </p>
            </div>

            <div className="space-y-6 border-t border-[#1C1216]/12 pt-8">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#8B435B] uppercase">
                  Lokacija ordinacije
                </p>
                <p className="mt-1 text-base text-[#1C1216]">
                  Novi Beograd, Srbija
                </p>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#8B435B] uppercase">
                  Zvanični kanali dr Marije Knežević
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-6 text-sm font-medium text-[#1C1216]">
                  <a
                    href="https://www.instagram.com/dr.marija.donovan/"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative pb-0.5 transition-colors duration-200 hover:text-[#8B435B]"
                  >
                    <span>Instagram (@dr.marija.donovan) ↗</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[#1C1216]/30 transition-colors duration-200 group-hover:bg-[#8B435B]"
                    />
                  </a>
                  <a
                    href="https://www.tiktok.com/@dr.marija.donovan"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative pb-0.5 transition-colors duration-200 hover:text-[#8B435B]"
                  >
                    <span>TikTok (@dr.marija.donovan) ↗</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-[#1C1216]/30 transition-colors duration-200 group-hover:bg-[#8B435B]"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Rim-Lit Editorial Concierge Panel with Sliding Pill Switcher */}
          <div className="concierge-reveal studio-arch-lit rounded-[30px] bg-[#EAE2D8] p-6 sm:p-10 lg:col-span-7 lg:p-12">
            {/* Sliding Velvet Pill Segmented Control */}
            <div
              role="tablist"
              aria-label="Vrsta upita"
              className="relative grid w-full max-w-md grid-cols-2 rounded-full bg-[#F5EFEA] p-1.5"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-[#331824] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  mode === "doctor" ? "translate-x-full" : "translate-x-0"
                }`}
              />

              <button
                type="button"
                role="tab"
                aria-selected={mode === "patient"}
                onClick={() => switchMode("patient")}
                className={`relative z-10 rounded-full px-4 py-2.5 text-center text-xs font-medium transition-colors duration-200 ${
                  mode === "patient"
                    ? "text-[#F5EFEA]"
                    : "text-[#5E4E54] hover:text-[#1C1216]"
                }`}
              >
                Pregled ili tretman
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "doctor"}
                onClick={() => switchMode("doctor")}
                className={`relative z-10 rounded-full px-4 py-2.5 text-center text-xs font-medium transition-colors duration-200 ${
                  mode === "doctor"
                    ? "text-[#F5EFEA]"
                    : "text-[#5E4E54] hover:text-[#1C1216]"
                }`}
              >
                Edukacija za lekare
              </button>
            </div>

            {/* Always-mounted ARIA Status Region for Screen Reader Announcements */}
            <div role="status" aria-live="polite" className="sr-only">
              {sent
                ? `Upit je sačuvan za ${name}, tema ${topic}.`
                : errorMsg}
            </div>

            {sent ? (
              <div className="space-y-5 py-12">
                <p className="text-xs font-medium tracking-[0.12em] text-[#8B435B] uppercase">
                  Upit je sačuvan
                </p>
                <h3 className="font-editorial text-3xl text-[#1C1216] sm:text-4xl">
                  Hvala vam, {name}.
                </h3>
                <p className="text-pretty-copy max-w-[46ch] text-sm leading-relaxed text-[#5E4E54] sm:text-base">
                  Vaše interesovanje za{" "}
                  <strong className="font-medium text-[#1C1216]">{topic}</strong> je
                  evidentirano. Javićemo vam se na broj{" "}
                  <strong className="tabular-nums font-medium text-[#331824]">{phone}</strong> radi
                  dogovora oko prvog slobodnog termina na Novom Beogradu.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn-tactile rounded-full border border-[#1C1216]/20 bg-[#F5EFEA]/70 px-5 py-2.5 text-xs font-medium text-[#1C1216] hover:border-[#331824]"
                >
                  Izmeni podatke
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-8 space-y-7">
                <div>
                  <span className="block text-xs font-medium text-[#5E4E54]">
                    {mode === "patient"
                      ? "Šta želite da zakažete?"
                      : "Koji program edukacije vas zanima?"}
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {choices.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setTopic(item)}
                          className={`btn-tactile rounded-full border px-4 py-2 text-xs ${
                            active
                              ? "border-[#331824] bg-[#331824] text-[#F5EFEA]"
                              : "border-[#1C1216]/15 bg-[#F5EFEA]/75 text-[#1C1216] hover:border-[#331824]/50"
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-medium text-[#5E4E54]"
                    >
                      {mode === "patient" ? "Ime i prezime *" : "Titula, ime i prezime *"}
                    </label>
                    <div className="input-light-wrap mt-2">
                      <input
                        ref={nameInputRef}
                        id="client-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-invalid={Boolean(errorMsg && !name.trim())}
                        aria-describedby={errorMsg ? "concierge-form-error" : undefined}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        placeholder={
                          mode === "patient" ? "Vaše ime i prezime" : "dr Ime i prezime"
                        }
                        className="w-full border-b border-[#1C1216]/20 bg-transparent py-3 text-base text-[#1C1216] placeholder:text-[#8A787E] focus:outline-none sm:text-sm"
                      />
                      <span className="input-light-line" aria-hidden="true" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-medium text-[#5E4E54]"
                    >
                      Broj telefona (Viber / WhatsApp) *
                    </label>
                    <div className="input-light-wrap mt-2">
                      <input
                        ref={phoneInputRef}
                        id="client-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        aria-invalid={Boolean(errorMsg && name.trim() && !phone.trim())}
                        aria-describedby={errorMsg ? "concierge-form-error" : undefined}
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errorMsg) setErrorMsg("");
                        }}
                        placeholder="+381 6X XXX XXXX"
                        className="tabular-nums w-full border-b border-[#1C1216]/20 bg-transparent py-3 text-base text-[#1C1216] placeholder:text-[#8A787E] focus:outline-none sm:text-sm"
                      />
                      <span className="input-light-line" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-note"
                    className="block text-xs font-medium text-[#5E4E54]"
                  >
                    Kratka napomena ili željeni termin (opciono)
                  </label>
                  <div className="input-light-wrap mt-2">
                    <textarea
                      id="client-note"
                      name="note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={
                        mode === "patient"
                          ? "Napišite pitanje ili okvirne dane koji vam odgovaraju…"
                          : "Napišite vaše dosadašnje iskustvo i fokus edukacije…"
                      }
                      className="w-full resize-none border-b border-[#1C1216]/20 bg-transparent py-2.5 text-base leading-relaxed text-[#1C1216] placeholder:text-[#8A787E] focus:outline-none sm:text-sm"
                    />
                    <span className="input-light-line" aria-hidden="true" />
                  </div>
                </div>

                {errorMsg ? (
                  <p id="concierge-form-error" className="text-xs font-medium text-[#8B435B]">
                    {errorMsg}
                  </p>
                ) : null}

                <button
                  type="submit"
                  data-cursor="Pošalji"
                  data-magnetic="0.14"
                  className="btn-tactile group flex w-full items-center justify-between rounded-full bg-[#331824] px-7 py-4 text-xs font-medium tracking-[0.06em] text-[#F5EFEA] hover:bg-[#4B2436]"
                >
                  <span className="btn-tactile-sheen" aria-hidden="true" />
                  <span className="relative z-10">
                    {mode === "patient"
                      ? "Pošalji zahtev za konsultaciju"
                      : "Pošalji prijavu za edukaciju"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative z-10 inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Official Brand Signature Footer */}
        <div className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[#1C1216]/12 pt-10 sm:flex-row">
          <img
            src="/media/donovan-logo-dark.png"
            alt="2021 Donovan Aesthetics"
            className="h-10 w-auto object-contain opacity-90"
          />
          <p className="tabular-nums text-center text-xs text-[#5E4E54] sm:text-right">
            © 2021–2026 Donovan Aesthetics, Dr Marija Knežević, Novi Beograd
          </p>
        </div>
      </div>
    </footer>
  );
}
