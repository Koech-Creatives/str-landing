"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PaymentMethodsBand } from "./PaymentMethodsBand";
import { HowItWorks } from "./HowItWorks";
import { FeaturesBento } from "./FeaturesBento";
import { MonthAtAGlance } from "./MonthAtAGlance";
import { ForTenants } from "./ForTenants";
import { FaqSection } from "./FaqSection";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";
import { GetStartedModal } from "./GetStartedModal";

export function LandingPageClient() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] bg-white text-[#0E0F0C] overflow-x-clip">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar onOpenGetStarted={() => setModalOpen(true)} />
        <main>
          <Hero onOpenGetStarted={() => setModalOpen(true)} />
          <PaymentMethodsBand />
          <HowItWorks />
          <FeaturesBento />
          <MonthAtAGlance />
          <ForTenants />
          <FaqSection />
          <FinalCta onOpenGetStarted={() => setModalOpen(true)} />
        </main>
        <Footer />
        <GetStartedModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
