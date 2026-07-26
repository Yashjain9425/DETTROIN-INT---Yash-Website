import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { Button } from "../../components/Button";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { heroData } from "../../data/home/heroData";
import { cn } from "../../utils/cn";

export const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isPlaying || shouldReduceMotion) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroData.slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying, shouldReduceMotion]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + heroData.slides.length) % heroData.slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroData.slides.length);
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
            style={{ backgroundImage: `url(${heroData.slides[currentSlide].image})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-primary/65 backdrop-brightness-90" />
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white select-none">
        
        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 bg-accent-green/20 backdrop-blur-sm border border-accent-green/30 rounded-full px-4 py-1.5 mb-6 text-xs md:text-sm font-semibold tracking-wider uppercase text-accent-green-light font-sans"
        >
          <span>{heroData.tagline}</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display leading-tight tracking-tight max-w-5xl mx-auto mb-10"
        >
          {heroData.title}
        </motion.h1>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={heroData.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto focus:outline-none"
          >
            <Button variant="primary" size="lg" className="w-full gap-2">
              {heroData.ctaText}
              <ArrowRight size={20} />
            </Button>
          </a>
          <Button
            variant="outline"
            size="lg"
            onClick={handleScrollDown}
            className="w-full sm:w-auto border-white text-white hover:bg-white/10"
          >
            Explore Curriculum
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
            {heroData.slides.map((_, index) => (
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
