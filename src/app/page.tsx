import React from "react";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { AtelierCursor } from "@/components/motion/AtelierCursor";
import { SilkHeader } from "@/components/navigation/SilkHeader";
import { SilkIrisPreloader } from "@/components/sections/SilkIrisPreloader";
import { CoutureHero } from "@/components/sections/CoutureHero";
import { CinemaZoomPortal } from "@/components/sections/CinemaZoomPortal";
import { HorizontalLookbook } from "@/components/sections/HorizontalLookbook";
import { KineticTreatmentIndex } from "@/components/sections/KineticTreatmentIndex";
import { VelvetEducationTheatre } from "@/components/sections/VelvetEducationTheatre";
import { NoviBeogradConcierge } from "@/components/sections/NoviBeogradConcierge";

export default function DonovanLandingPage() {
  return (
    <SmoothScrollProvider>
      <a
        href="#glavni-sadrzaj"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-full focus:bg-[#331824] focus:px-5 focus:py-2.5 focus:text-xs focus:font-medium focus:text-[#F5EFEA]"
      >
        Preskoči na glavni sadržaj
      </a>

      <div className="paper-grain" aria-hidden="true" />
      <SilkIrisPreloader />
      <AtelierCursor />
      <SilkHeader />

      <main id="glavni-sadrzaj">
        <CoutureHero />
        <CinemaZoomPortal />
        <HorizontalLookbook />
        <KineticTreatmentIndex />
        <VelvetEducationTheatre />
      </main>

      <NoviBeogradConcierge />
    </SmoothScrollProvider>
  );
}
