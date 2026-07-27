import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { EnquiryModal } from "../components/EnquiryModal";
import { BrochureBanner } from "../sections/home/BrochureBanner";
import { overviewData } from "../data/overview/overviewData";
import { SectionHeading } from "../components/SectionHeading";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { motion } from "framer-motion";
import { 
  CheckCircle, 
  ShieldAlert, 
  Shield, 
  Zap, 
  Heart, 
  Award, 
  HelpCircle, 
  BookOpen, 
  Users,
  ArrowDown
} from "lucide-react";

// Map each core value to a specific high-quality Lucide icon
const valueIconMap: Record<string, React.ComponentType<any>> = {
  Resilience: Shield,
  Hustle: Zap,
  Compassion: Heart,
  Respect: Award,
  Curiosity: HelpCircle,
  Intellect: BookOpen,
  Inclusivity: Users
};

export const Overview: React.FC = () => {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpenEnquiry = () => setIsEnquiryOpen(true);
  const handleCloseEnquiry = () => setIsEnquiryOpen(false);

  const handleScrollDown = () => {
    document.querySelector("#intro")?.scrollIntoView({ behavior: "smooth" });
  };

  // Animation configurations
  const fadeInUp = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-warm-white">
      {/* Header Navigation */}
      <Navbar onOpenEnquiry={handleOpenEnquiry} solid={true} />

      {/* Main Structural Elements */}
      <main id="main-content" className="flex-grow pt-20">
        
        {/* Redesigned Hero Banner Section */}
        <section 
          className="relative h-[55vh] sm:h-[60vh] md:h-[65vh] flex items-center justify-center overflow-hidden bg-primary text-white text-center"
          aria-label="About Pavna School Banner"
        >
          {/* Ken Burns Background Zoom Animation */}
          <motion.div 
            initial={{ scale: shouldReduceMotion ? 1 : 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: "url('https://pavnaschoolaligarh.com/wp-content/uploads/2026/04/Rectangle-1-3.webp')" }} 
          />
          {/* Readability Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/70 to-primary" />
          
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 select-none">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs sm:text-sm uppercase tracking-widest text-accent-green-light font-bold font-sans"
            >
              ABOUT PAVNA SCHOOL
            </motion.div>
            
            {/* Visual Divider */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="h-[1px] bg-accent-green-light mx-auto"
            />
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-display tracking-tight leading-tight max-w-3xl mx-auto"
            >
              Nurturing Leaders for a Dynamic World
            </motion.h1>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
            <motion.button
              onClick={handleScrollDown}
              aria-label="Scroll down to introduction details"
              animate={shouldReduceMotion ? {} : { y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-white/60 hover:text-white p-2.5 rounded-full bg-black/10 hover:bg-black/25 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light"
            >
              <ArrowDown size={18} />
            </motion.button>
          </div>
        </section>

        {/* Editorial Introduction Section */}
        <section className="py-16 sm:py-20 bg-white font-sans border-b border-border" id="intro">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 items-start">
              
              {/* Left Column: Heading Label */}
              <div className="space-y-3">
                <span className="text-[10px] sm:text-xs uppercase font-bold text-accent-green tracking-widest block">
                  Introduction
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-primary leading-tight">
                  28 Years of Educational Legacy
                </h2>
                <div className="h-[2px] w-12 bg-accent-green/30 rounded" />
              </div>

              {/* Right Column: Paragraph Text Block */}
              <div className="max-w-3xl">
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-base sm:text-lg md:text-xl text-secondary leading-relaxed font-light font-sans"
                >
                  {overviewData.intro}
                </motion.p>
              </div>

            </div>
          </div>
        </section>

        {/* Vision Section (Alternating Left Text, Right Image) */}
        <section className="py-20 sm:py-24 bg-warm-white font-sans border-b border-border" id="vision">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Text Block */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-bold font-display text-accent-green/20 leading-none">
                    01
                  </span>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-accent-green tracking-widest block">
                      Philosophy
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-primary tracking-tight">
                      OUR VISION
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 text-secondary text-sm sm:text-base leading-relaxed font-light max-w-xl">
                  {overviewData.vision.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </motion.div>

              {/* Right Image Block */}
              <motion.div
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-premium border border-border aspect-[4/3]"
              >
                <img
                  src="https://pavnaschoolaligarh.com/wp-content/uploads/2026/04/Group-3-1.webp"
                  alt="Pavna School Students Group"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>

            </div>
          </div>
        </section>

        {/* Mission Section (Alternating Left Image, Right Text) */}
        <section className="py-20 sm:py-24 bg-primary text-white font-sans border-b border-accent-green/10" id="mission">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Image Block */}
              <motion.div
                initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl overflow-hidden shadow-premium border border-white/5 aspect-[4/3] order-2 lg:order-1"
              >
                <img
                  src="https://pavnaschoolaligarh.com/wp-content/uploads/2026/04/Rectangle-1-3.webp"
                  alt="Pavna School Aligarh Campus Building"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                />
              </motion.div>

              {/* Right Text Block */}
              <motion.div
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6 order-1 lg:order-2"
              >
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-bold font-display text-white/10 leading-none">
                    02
                  </span>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-accent-green-light tracking-widest block">
                      Target & Goals
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-display text-white tracking-tight">
                      OUR MISSION
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 text-white/80 text-sm sm:text-base leading-relaxed font-light max-w-xl">
                  {overviewData.mission.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Redesigned 3-Column Core Values Grid */}
        <section className="py-20 sm:py-24 bg-white font-sans border-b border-border" id="values">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <SectionHeading
              tag="The Pavna Ethos"
              title="Our Core Values"
              subtitle="Seven timeless values shaping the character of our learners and the culture of our schools."
              align="center"
            />

            {/* Values Grid: 3 Columns on Desktop, 2 on Tablet, 1 on Mobile */}
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12"
            >
              {overviewData.values.map((val) => {
                const IconComponent = valueIconMap[val.title] || Shield;

                return (
                  <motion.div
                    key={val.title}
                    variants={fadeInUp}
                    className="p-6 sm:p-8 bg-warm-white rounded-2xl border border-border hover:border-accent-green/30 hover:bg-white hover:shadow-premium hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Icon Capsule */}
                      <div className="p-3 bg-primary/5 rounded-xl text-accent-green group-hover:bg-accent-green group-hover:text-white transition-colors duration-300 w-fit">
                        <IconComponent size={22} />
                      </div>
                      <h4 className="font-bold text-lg text-primary font-sans leading-tight">
                        {val.title}
                      </h4>
                      <p className="text-secondary text-xs sm:text-sm leading-relaxed font-sans font-light">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>
        </section>

        {/* Traditional vs Pavna Comparative Grid */}
        <section className="py-20 sm:py-24 bg-warm-white font-sans border-b border-border" id="ethos-shift">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <SectionHeading
              tag="The Paradigm Shift"
              title="Traditional vs Pavna Schools"
              subtitle="See how we are shifting from traditional content-based rote learning to modern concept-based holistic environments."
              align="center"
            />

            <div className="space-y-16 mt-16 max-w-6xl mx-auto">
              {overviewData.comparison.map((pillar, pillarIdx) => (
                <div key={pillarIdx} className="space-y-6">
                  {/* Sub-heading divider */}
                  <h3 className="text-sm font-bold uppercase tracking-widest text-accent-green font-sans border-b border-border/80 pb-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
                    {pillar.title}
                  </h3>
                  
                  {/* Side-by-Side Comparison grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {pillar.rows.map((row, rowIdx) => (
                      <React.Fragment key={rowIdx}>
                        
                        {/* Traditional Card (Red indicator) */}
                        <motion.div
                          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="bg-white p-6 sm:p-8 rounded-3xl border border-border shadow-sm flex items-start gap-4 hover:border-red-100 hover:shadow-md transition-all duration-300 group"
                        >
                          <div className="p-2.5 bg-red-50 rounded-xl text-red-400 flex-shrink-0">
                            <ShieldAlert size={20} />
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-primary/45 tracking-widest font-sans">
                              Traditional Schools
                            </span>
                            <p className="text-secondary text-xs sm:text-sm leading-relaxed font-sans font-light">
                              {row.traditional}
                            </p>
                          </div>
                        </motion.div>

                        {/* Pavna Card (Green active indicator) */}
                        <motion.div
                          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="bg-white p-6 sm:p-8 rounded-3xl border border-border shadow-sm flex items-start gap-4 hover:border-accent-green/30 hover:shadow-premium bg-gradient-to-br from-white via-white to-accent-green/5 transition-all duration-300 group"
                        >
                          <div className="p-2.5 bg-accent-green/10 rounded-xl text-accent-green flex-shrink-0 group-hover:bg-accent-green group-hover:text-white transition-colors duration-300">
                            <CheckCircle size={20} />
                          </div>
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-accent-green tracking-widest font-sans">
                              Pavna Schools
                            </span>
                            <p className="text-primary text-xs sm:text-sm leading-relaxed font-sans font-semibold">
                              {row.pavna}
                            </p>
                          </div>
                        </motion.div>

                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* Brochure CTA Banner */}
        <BrochureBanner />

      </main>

      {/* Shared Footer */}
      <Footer />

      {/* Enquiry Form Modal */}
      <EnquiryModal isOpen={isEnquiryOpen} onClose={handleCloseEnquiry} />
    </div>
  );
};
