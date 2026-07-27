import React from "react";
import { motion } from "framer-motion";
import { welcomeData } from "../../data/home/welcomeData";
import { SectionHeading } from "../../components/SectionHeading";
import { Quote, ArrowRight } from "lucide-react";
import { Button } from "../../components/Button";

export const WelcomeSection: React.FC = () => {
  return (
    <section className="py-20 bg-warm-white text-primary border-b border-border" id="welcome">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Heading */}
        <SectionHeading
          tag="About Us"
          title="Nurturing Excellence, Grounded in Values"
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Left Column: School Story (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold font-display text-primary leading-tight">
              {welcomeData.title}
            </h3>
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

            {/* Embedded Official School Group Image */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="my-6 rounded-2xl overflow-hidden shadow-sm border border-border max-w-xl"
            >
              <img
                src="https://pavnaschoolaligarh.com/wp-content/uploads/2026/04/Group-3-1.webp"
                alt="Pavna School Students Group"
                loading="lazy"
                className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </motion.div>

            <div className="pt-2">
              <a
                href={welcomeData.readMoreHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block focus:outline-none"
              >
                <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/5">
                  Read More
                  <ArrowRight size={16} />
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: Leadership Messages (5 Cols) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <h3 className="text-xl font-bold font-display text-primary mb-2">
              Leadership Message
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
                
                <p className="text-secondary italic text-sm leading-relaxed font-sans relative z-10">
                  "{lead.quote}"
                </p>
                
                <div className="pt-2 border-t border-border flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-base text-primary font-sans leading-none mb-1">
                      {lead.name}
                    </h4>
                    <p className="text-xs text-accent-green font-semibold uppercase tracking-wider">
                      {lead.role}
                    </p>
                  </div>
                  {/* Initials Placeholder */}
                  <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center font-bold text-sm text-primary font-display border border-border">
                    {lead.initials}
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
