import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import ModuleExplorer from '../components/landing/ModuleExplorer';
import FeatureShowcase from '../components/landing/FeatureShowcase';
import {
  TrustedBySection,
  IndustriesSection,
  PricingSection,
  FaqSection,
  FinalCtaSection,
  FooterSection,
  DemoRequestModal,
} from '../components/landing/LandingSections';

export default function LandingPage() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex flex-col font-sans">
        <Navbar onOpenDemo={() => setDemoModalOpen(true)} />

        <main className="flex-1">
          <HeroSection onOpenDemo={() => setDemoModalOpen(true)} />
          <TrustedBySection />
          <ModuleExplorer />
          <FeatureShowcase />
          <IndustriesSection />
          <PricingSection onOpenDemo={() => setDemoModalOpen(true)} />
          <FaqSection />
          <FinalCtaSection onOpenDemo={() => setDemoModalOpen(true)} />
        </main>

        <FooterSection />
        <DemoRequestModal open={demoModalOpen} onClose={() => setDemoModalOpen(false)} />
      </div>
    </MotionConfig>
  );
}
