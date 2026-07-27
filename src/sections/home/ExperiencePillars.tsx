import React from "react";
import { motion } from "framer-motion";
import { experienceData } from "../../data/home/experienceData";
import { SectionHeading } from "../../components/SectionHeading";
import { Cpu, Palette, Trophy, Compass, Heart, Home, Users, Bus } from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  Cpu: Cpu,
  Palette: Palette,
  Trophy: Trophy,
  Compass: Compass,
  Heart: Heart,
  Home: Home,
  Users: Users,
  Bus: Bus,
};

export const ExperiencePillars: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="experience-pillars">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionHeading
          tag="Academics & Campus"
          title="A Quick Insight Into Our Students' Learning Path"
          align="center"
        />

        {/* 8-Card Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {experienceData.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon] || Cpu;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex flex-col bg-warm-white rounded-2xl overflow-hidden border border-border hover:border-accent-green/30 hover:shadow-premium transition-all duration-300"
              >
                {/* Featured Top Image Header */}
                {pillar.imageFallback && (
                  <div className="h-40 overflow-hidden border-b border-border bg-primary/5">
                    <img
                      src={pillar.imageFallback}
                      alt={pillar.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Icon & Title Block */}
                <div className="p-6 pb-4 border-b border-border bg-white flex items-center gap-3">
                  <div className="p-2 bg-accent-green/10 rounded-lg text-accent-green group-hover:bg-accent-green group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <IconComponent size={20} />
                  </div>
                  <h4 className="font-bold text-base text-primary font-sans leading-tight">
                    {pillar.title}
                  </h4>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <p className="text-secondary text-xs sm:text-sm leading-relaxed font-sans font-light">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
