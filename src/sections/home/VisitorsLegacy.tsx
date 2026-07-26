import React from "react";
import { motion } from "framer-motion";
import { visitorsData } from "../../data/home/visitorsData";
import { SectionHeading } from "../../components/SectionHeading";
import { Sparkles } from "lucide-react";

export const VisitorsLegacy: React.FC = () => {
  return (
    <section className="py-20 bg-warm-white border-b border-border font-sans" id="visitors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <SectionHeading
          tag="Our Legacy of Inspiration"
          title="Distinguished Visitors & Guests"
          subtitle="Over our 28+ years of legacy, we have had the honor of welcoming inspiring leaders, sports legends, authors, and visionaries to our campus."
          align="center"
        />

        {/* Visitors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
          {visitorsData.map((guest, index) => (
            <motion.div
              key={guest.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.02 }}
              className="p-4 bg-white rounded-xl border border-border flex items-center gap-3 shadow-[0_2px_8px_-3px_rgba(0,0,0,0.05)] hover:shadow-sm hover:border-accent-green/20 transition-all group"
            >
              <div className="p-2 bg-primary/5 rounded-lg text-accent-green group-hover:bg-accent-green group-hover:text-white transition-colors duration-300">
                <Sparkles size={16} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xs sm:text-sm text-primary font-sans leading-tight">
                  {guest.name}
                </span>
                <span className="text-[10px] text-muted font-sans font-light mt-0.5 leading-none">
                  {guest.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
