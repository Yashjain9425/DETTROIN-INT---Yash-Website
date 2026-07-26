import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "../../components/Button";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { cn } from "../../utils/cn";

export interface HeroProps {
  onOpenEnquiry: () => void;
}

const slideImages = [
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1920&q=80",
];

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  // Slide rotator interval
  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying, shouldReduceMotion]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slideImages.length) % slideImages.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slideImages.length);
  };

  const handleScrollDown = () => {
    document.querySelector("#welcome")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary pt-20"
      aria-label="Welcome Banner"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slideImages[currentSlide]})` }}
          />
        </AnimatePresence>
        {/* Contrast Overlay */}
        <div className="absolute inset-0 bg-primary/70 backdrop-brightness-75" />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white select-none">
        
        {/* tag reveal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-accent-green/20 backdrop-blur-sm border border-accent-green/30 rounded-full px-4 py-1.5 mb-6 text-xs md:text-sm font-semibold tracking-wider uppercase text-accent-green-light font-sans"
        >
          <span>Pavna School, Aligarh</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-tight tracking-tight max-w-5xl mx-auto mb-6"
        >
          Shaping Tomorrow's Leaders Today
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl md:text-2xl text-white/90 font-sans max-w-3xl mx-auto mb-10 leading-relaxed font-light"
        >
          Holistic education. Strong values. Limitless opportunities.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" onClick={onOpenEnquiry} className="w-full sm:w-auto gap-2">
            Apply Online
            <ArrowRight size={20} />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleScrollDown}
            className="w-full sm:w-auto border-white text-white hover:bg-white/10"
          >
            Explore Campus
          </Button>
        </motion.div>

      </div>

      {/* Slide Navigation Controls */}
      <div className="absolute bottom-8 left-4 right-4 z-10 flex items-center justify-between max-w-7xl mx-auto px-4">
        
        {/* Play/Pause & Indicators */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause auto-slide" : "Start auto-slide"}
            className="text-white/80 hover:text-white p-2 rounded-full bg-black/20 backdrop-blur-sm transition-colors focus:ring-2 focus:ring-accent-green-light"
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <div className="flex gap-2">
            {slideImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  currentSlide === index ? "w-8 bg-accent-green-light" : "w-2 bg-white/50"
                )}
              />
            ))}
          </div>
        </div>

        {/* Next/Prev buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={handlePrev}
            aria-label="Previous slide"
            className="text-white/85 hover:text-white p-2.5 rounded-full bg-black/20 hover:bg-black/45 transition-all focus:ring-2 focus:ring-accent-green-light"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next slide"
            className="text-white/85 hover:text-white p-2.5 rounded-full bg-black/20 hover:bg-black/45 transition-all focus:ring-2 focus:ring-accent-green-light"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </div>

    </section>
  );
};
