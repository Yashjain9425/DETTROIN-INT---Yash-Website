import React from "react";
import { motion } from "framer-motion";
import { welcomeData } from "../../data/home/welcomeData";
import { SectionHeading } from "../../components/SectionHeading";
import { Quote, Heart } from "lucide-react";

export const WelcomeSection: React.FC = () => {
  return (
    <section className="py-20 bg-warm-white text-primary border-b border-border" id="welcome">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Heading */}
        <SectionHeading
          tag="Welcome to Pavna School"
          title="Nurturing Excellence, Grounded in Values"
          subtitle={welcomeData.subtitle}
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: School Story & The Promise Values (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-secondary leading-relaxed font-sans text-base sm:text-lg">
              {welcomeData.paragraphs.map((p, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Core Values display */}
            <div className="pt-6">
              <h3 className="text-xl font-bold font-display text-primary mb-4 flex items-center gap-2">
                <Heart size={20} className="text-accent-green" />
                Seven Core Values of Our Promise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {welcomeData.values.map((val, index) => (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="p-4 bg-white rounded-xl border border-border hover:border-accent-green/30 hover:shadow-sm transition-all"
                  >
                    <span className="font-bold text-accent-green font-sans text-sm block mb-1">
                      # {val.title}
                    </span>
                    <p className="text-xs text-muted leading-relaxed font-sans">
                      {val.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Leadership Quotes (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold font-display text-primary mb-2">
              School Leadership
            </h3>
            
            {welcomeData.leadership.map((lead, index) => (
              <motion.div
                key={lead.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative bg-white p-6 rounded-2xl border-l-4 border-accent-green shadow-sm hover:shadow-md transition-all space-y-4"
              >
                <Quote className="absolute top-4 right-4 text-accent-green/10 w-12 h-12" />
                
                {lead.quote && (
                  <p className="text-secondary italic text-sm md:text-base leading-relaxed font-sans relative z-10">
                    "{lead.quote}"
                  </p>
                )}
                
                <div className="pt-2 border-t border-border flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-base text-primary font-sans leading-none mb-1">
                      {lead.name}
                    </h4>
                    <p className="text-xs text-accent-green font-semibold uppercase tracking-wider">
                      {lead.role}
                    </p>
                  </div>
                  {/* Decorative Initials Headshot */}
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center font-bold text-sm text-primary font-display border border-border">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
