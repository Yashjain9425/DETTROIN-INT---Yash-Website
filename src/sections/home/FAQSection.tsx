import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqsData } from "../../data/home/faqsData";
import { SectionHeading } from "../../components/SectionHeading";
import { ChevronDown, ExternalLink } from "lucide-react";
import { cn } from "../../utils/cn";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="py-20 bg-warm-white border-b border-border font-sans" id="faqs">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <SectionHeading
          tag="FAQ"
          title="Frequently Asked Questions"
          align="center"
        />

        {/* Accordions */}
        <div className="space-y-4 mt-8" role="tablist" aria-label="FAQs Accordion List">
          {faqsData.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={cn(
                  "border rounded-xl bg-white transition-all overflow-hidden",
                  isOpen ? "border-accent-green shadow-sm" : "border-border hover:border-accent-green/30"
                )}
              >
                {/* Header Toggle Button */}
                <button
                  role="tab"
                  aria-selected={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <span className="font-bold text-sm sm:text-base text-primary font-sans leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={cn(
                      "text-primary/60 transition-transform duration-300 ml-4 flex-shrink-0",
                      isOpen && "rotate-180 text-accent-green"
                    )}
                  />
                </button>

                {/* Answer Area Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="tabpanel"
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-border bg-warm-white/30 text-xs sm:text-sm text-secondary font-sans leading-relaxed space-y-3">
                        <p>{faq.answer}</p>
                        {faq.linkHref && faq.linkText && (
                          <div className="pt-2">
                            <a
                              href={faq.linkHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-semibold text-accent-green hover:underline focus:outline-none"
                            >
                              {faq.linkText}
                              <ExternalLink size={14} />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
