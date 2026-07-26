import React from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "../../components/Button";
import { contactData } from "../../data/home/contactData";

export const BrochureBanner: React.FC = () => {
  return (
    <section className="relative py-16 bg-primary text-white overflow-hidden font-sans">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent-green/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold font-display"
        >
          Inspiring Students to Learn, Grow and Lead
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-sm sm:text-base text-white/80 max-w-2xl mx-auto"
        >
          Understanding the path of learning at Pavna. Download our official school prospectus to explore our core academic framework, curriculum tracks, and student developments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="pt-2"
        >
          <a
            href={contactData.brochureUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block focus:outline-none"
          >
            <Button variant="primary" className="gap-2 bg-accent-green hover:bg-accent-green-light text-white">
              <Download size={18} />
              Download Brochure
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
