import React from "react";
import { motion } from "framer-motion";
import { contactData } from "../../data/home/contactData";
import { SectionHeading } from "../../components/SectionHeading";
import { Button } from "../../components/Button";
import { Phone, MapPin, ExternalLink, ArrowRight, Download } from "lucide-react";

export const ContactSection: React.FC = () => {
  return (
    <section className="bg-white font-sans" id="campuses">
      
      {/* Begin Your Journey Banner (Float/Header) */}
      <div className="bg-primary py-16 text-white text-center relative overflow-hidden border-b border-border">
        {/* Decor Blur */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-bold font-display"
          >
            {contactData.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed"
          >
            {contactData.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <a
              href={contactData.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto focus:outline-none"
            >
              <Button variant="primary" className="w-full gap-2 bg-accent-green hover:bg-accent-green-light text-white">
                Apply Now
                <ArrowRight size={16} />
              </Button>
            </a>
            <a
              href={contactData.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto focus:outline-none"
            >
              <Button variant="outline" className="w-full gap-2 border-white text-white hover:bg-white/10">
                <Download size={16} />
                Download Brochure
              </Button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Campus Directory Content */}
      <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeading
          tag="Our Network"
          title="Our Campuses"
          subtitle="Explore our academic branches across the region, connecting CBSE and international curriculum standards."
          align="center"
        />

        {/* Campuses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {contactData.campuses.map((campus, index) => (
            <motion.div
              key={campus.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col justify-between p-6 bg-warm-white rounded-2xl border border-border shadow-[0_2px_12px_-5px_rgba(0,0,0,0.03)] hover:shadow-premium hover:border-accent-green/20 transition-all group"
            >
              <div className="space-y-4">
                {/* Icon Marker */}
                <div className="p-3 bg-accent-green/10 rounded-xl text-accent-green w-fit group-hover:bg-accent-green group-hover:text-white transition-colors duration-300">
                  <MapPin size={22} />
                </div>
                
                {/* Title */}
                <h4 className="font-bold text-lg text-primary font-display leading-tight">
                  {campus.name}
                </h4>

                {/* Address */}
                <p className="text-secondary text-xs sm:text-sm leading-relaxed font-light">
                  {campus.address}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-6 border-t border-border space-y-3">
                <a
                  href={`tel:${campus.phoneRaw}`}
                  className="flex items-center gap-3 text-secondary text-xs sm:text-sm hover:text-accent-green font-medium transition-colors focus:outline-none"
                >
                  <Phone size={16} className="text-accent-green" />
                  {campus.phone}
                </a>

                <a
                  href={campus.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-secondary text-xs sm:text-sm hover:text-accent-green font-medium transition-colors focus:outline-none"
                >
                  <ExternalLink size={16} className="text-accent-green" />
                  Get Directions
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
};
