import React from "react";
import { motion } from "framer-motion";
import { statsData } from "../../data/home/statsData";
import { AnimatedCounter } from "../../components/AnimatedCounter";

export const StatsBanner: React.FC = () => {
  return (
    <section className="bg-primary py-12 md:py-16 border-b border-white/5 select-none" id="stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10"
            >
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sans tracking-tight mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-white font-semibold text-sm sm:text-base font-sans tracking-wide">
                {stat.label}
              </p>
              <p className="text-white/60 text-xs mt-1 font-light leading-relaxed max-w-[160px] font-sans">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
