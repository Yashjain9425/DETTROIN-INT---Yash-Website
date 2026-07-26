import React from "react";
import { motion } from "framer-motion";
import { galleryData } from "../../data/home/galleryData";
import { SectionHeading } from "../../components/SectionHeading";
import { Button } from "../../components/Button";
import { ArrowRight } from "lucide-react";

export const GalleryLife: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-border" id="gallery font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          tag="Life at Pavna"
          title="Fostering Creativity & Character"
          subtitle="Explore the daily experiences that define our vibrant student community across sports, creative arts, and academic innovations."
          align="center"
        />

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {galleryData.map((item, index) => (
            <motion.div
              key={item.title + index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative h-72 rounded-2xl overflow-hidden shadow-sm border border-border"
            >
              {/* Background Image */}
              <img
                src={item.imageFallback}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/45 to-transparent transition-opacity duration-300" />

              {/* Text content block */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] uppercase font-bold text-accent-green-light tracking-widest font-sans">
                  {item.subtitle}
                </span>
                <h4 className="font-bold text-lg font-display leading-tight">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="https://pavnaschoolaligarh.com/profile-gallery/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block focus:outline-none"
          >
            <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary/5">
              View Gallery
              <ArrowRight size={16} />
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};
