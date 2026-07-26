import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { EnquiryModal } from "../components/EnquiryModal";
import { Hero } from "../sections/home/Hero";
import { StatsBanner } from "../sections/home/StatsBanner";
import { WelcomeSection } from "../sections/home/WelcomeSection";
import { ExperiencePillars } from "../sections/home/ExperiencePillars";
import { NoticeBoard } from "../sections/home/NoticeBoard";
import { ContactSection } from "../sections/home/ContactSection";

export const Home: React.FC = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const handleOpenEnquiry = () => setIsEnquiryOpen(true);
  const handleCloseEnquiry = () => setIsEnquiryOpen(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Skip to Main Content Link for Keyboard a11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-accent-green text-white px-4 py-2 rounded-lg font-semibold z-50 focus:ring-2 focus:ring-accent-green focus:outline-none"
      >
        Skip to Main Content
      </a>

      {/* Shared Header Navigation */}
      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      {/* Main Structural Elements */}
      <main id="main-content" className="flex-grow">
        {/* Hero Slide Banner */}
        <Hero onOpenEnquiry={handleOpenEnquiry} />

        {/* Animated Statistics */}
        <StatsBanner />

        {/* School Welcome & Core Values Timeline */}
        <WelcomeSection />

        {/* Core Pillars Experience Grid */}
        <ExperiencePillars />

        {/* Notices Board Accordions */}
        <NoticeBoard />

        {/* Multi-campus details and form queries */}
        <ContactSection />
      </main>

      {/* Footer Addresses block */}
      <Footer />

      {/* Enquiry Form Modal */}
      <EnquiryModal isOpen={isEnquiryOpen} onClose={handleCloseEnquiry} />
    </div>
  );
};
