import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "./Button";
import { navigationData } from "../data/home/navigationData";
import { useScrollPosition } from "../hooks/useScrollPosition";
import { cn } from "../utils/cn";

export interface NavbarProps {
  onOpenEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 20;

  // ESC key collapses mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => {
    if (isExternal) return; // Allow natural navigation for external links

    e.preventDefault();
    setIsOpen(false);

    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      // Update browser hash silently without reload
      window.history.pushState(null, "", href);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans",
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-border shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand area */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "#")}
            className="flex items-center gap-3 group focus-visible:ring-2 focus-visible:ring-accent-green focus-visible:ring-offset-2 rounded-lg"
          >
            {/* Logo Crest SVG */}
            <svg
              width="44"
              height="44"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary transition-transform group-hover:scale-105"
            >
              <rect x="10" y="10" width="80" height="80" rx="40" fill="#0B1B3D" />
              <path
                d="M50 25 L75 40 L75 60 L50 75 L25 60 L25 40 Z"
                stroke="#52B788"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path d="M50 25 L50 75" stroke="#52B788" strokeWidth="2" />
              <path d="M25 40 L75 60" stroke="#52B788" strokeWidth="2" />
              <path d="M25 60 L75 40" stroke="#52B788" strokeWidth="2" />
              <circle cx="50" cy="50" r="10" fill="#FAF9F6" stroke="#2D6A4F" strokeWidth="2" />
            </svg>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-primary font-display tracking-tight">
                PAVNA SCHOOL
              </span>
              <span className="text-[10px] uppercase font-semibold text-accent-green leading-none tracking-widest">
                Aligarh
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navigationData.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                onClick={(e) => handleLinkClick(e, item.href, item.isExternal)}
                className="text-sm font-medium text-secondary hover:text-accent-green transition-colors relative py-1 focus-visible:ring-2 focus-visible:ring-accent-green rounded px-1 flex items-center gap-1 group"
              >
                {item.label}
                {item.isExternal && (
                  <ExternalLink size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                )}
                {/* Underline reveal animation */}
                {!item.isExternal && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-green scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                )}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Button variant="primary" size="sm" onClick={onOpenEnquiry} className="gap-2">
              Enquire Now
              <ArrowRight size={16} />
            </Button>
          </div>

          {/* Mobile menu trigger button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close main menu" : "Open main menu"}
            className="lg:hidden text-primary hover:text-accent-green p-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-accent-green"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-primary/40 backdrop-blur-sm z-30"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          "lg:hidden fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white border-l border-border shadow-2xl z-40 transition-transform duration-300 transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Drawer Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-border">
            <span className="font-bold font-display text-primary">Navigation</span>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="text-primary hover:text-accent-green p-1.5 rounded-lg focus-visible:ring-2 focus-visible:ring-accent-green"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mobile Drawer Links */}
          <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-4" aria-label="Mobile Navigation">
            {navigationData.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                onClick={(e) => handleLinkClick(e, item.href, item.isExternal)}
                className="flex items-center justify-between text-base font-semibold text-primary hover:text-accent-green py-2 transition-colors border-b border-border/40 focus-visible:ring-2 focus-visible:ring-accent-green rounded px-2"
              >
                {item.label}
                {item.isExternal ? <ExternalLink size={16} /> : <ArrowRight size={16} className="opacity-60" />}
              </a>
            ))}
          </nav>

          {/* Mobile Drawer Footer CTA */}
          <div className="p-6 border-t border-border bg-warm-white">
            <Button variant="primary" size="md" onClick={() => { setIsOpen(false); onOpenEnquiry(); }} className="w-full gap-2">
              Enquire Now
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
