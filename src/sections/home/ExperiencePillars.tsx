import React from "react";
import { motion } from "framer-motion";
import { experienceData } from "../../data/home/experienceData";
import { SectionHeading } from "../../components/SectionHeading";
import { Cpu, Trophy, Heart, Home, Check } from "lucide-react";

const iconMap: Record<string, React.ComponentType<any>> = {
  Cpu: Cpu,
  Trophy: Trophy,
  Heart: Heart,
  Home: Home,
};

export const ExperiencePillars: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="experience-pillars">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionHeading
          tag="Core Experience"
          title="The Pillars of Pavna Education"
          subtitle="Discover how we blend advanced technological training, athletic development, and emotional intelligence into a single nurturing ecosystem."
          align="center"
        />

        {/* 2x2 Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {experienceData.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon] || Cpu;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative flex flex-col sm:flex-row bg-warm-white rounded-2xl overflow-hidden border border-border hover:border-accent-green/30 hover:shadow-premiumHover transition-all duration-300"
              >
                {/* Image Block */}
                <div className="sm:w-2/5 relative h-48 sm:h-auto overflow-hidden">
                  <img
                    src={pillar.imageFallback}
                    alt={pillar.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Subtle Color Overlay */}
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
                </div>

                {/* Content Block */}
                <div className="sm:w-3/5 p-6 sm:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Icon & Title Header */}
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-accent-green/10 rounded-xl text-accent-green group-hover:bg-accent-green group-hover:text-white transition-colors duration-300">
                        <IconComponent size={24} />
                      </div>
                      <h3 className="text-xl font-bold font-display text-primary">
                        {pillar.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-secondary text-sm leading-relaxed font-sans font-light">
                      {pillar.description}
                    </p>

                    {/* Bullet List Details */}
                    <ul className="space-y-2 pt-2" aria-label={`Details about ${pillar.title}`}>
                      {pillar.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-muted font-sans">
                          <Check size={14} className="text-accent-green mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
