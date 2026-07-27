import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, ExternalLink, ChevronDown } from "lucide-react";
import { Button } from "./Button";
import { navigationData } from "../data/home/navigationData";
import { useScrollPosition } from "../hooks/useScrollPosition";
import { cn } from "../utils/cn";

export interface NavbarProps {
  onOpenEnquiry: () => void;
  solid?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry, solid }) => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = solid || scrollY > 20;

  // ESC key collapses mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isExternal?: boolean) => {
    if (isExternal) return;

    e.preventDefault();
    setIsOpen(false);

    // If it's a pathname link (starts with /), route on client side
    if (href.startsWith("/")) {
      window.history.pushState(null, "", href);
      window.dispatchEvent(new Event("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Scroll to top for root empty hash
    if (href === "#" || href === "") {
      window.history.pushState(null, "", "/");
      window.dispatchEvent(new Event("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Standard hash-scrolling
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", href);
    } else {
      // If we are on a subpage and click a hash link (e.g. #campuses), route to home first and then scroll
      if (window.location.pathname !== "/") {
        window.history.pushState(null, "", "/" + href);
        window.dispatchEvent(new Event("popstate"));
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans",
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-border shadow-sm py-3"
          : "bg-transparent py-5 text-white"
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
              <span className={cn(
                "font-bold text-lg leading-tight font-display tracking-tight transition-colors",
                isScrolled ? "text-primary" : "text-white"
              )}>
                PAVNA SCHOOL
              </span>
              <span className="text-[10px] uppercase font-semibold text-accent-green-light leading-none tracking-widest">
                Aligarh
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
            {navigationData.map((item) => {
              const hasDropdown = !!item.items;

              if (hasDropdown) {
                return (
                  <div key={item.label} className="relative group py-2">
                    <button
                      className={cn(
                        "text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent-green rounded px-1 flex items-center gap-1 cursor-pointer",
                        isScrolled ? "text-secondary hover:text-accent-green" : "text-white/90 hover:text-white"
                      )}
                    >
                      {item.label}
                      <ChevronDown size={14} className="opacity-60 group-hover:rotate-180 transition-transform duration-200" />
                    </button>
                    
                    {/* Dropdown Menu Panel */}
                    <div className="absolute left-0 mt-2 w-64 rounded-xl bg-white border border-border shadow-premium opacity-0 invisible group-hover:opacity-100 group-hover:visible focus-within:opacity-100 focus-within:visible transition-all duration-205 z-50 py-2">
                      {item.items?.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={subItem.href}
                          target={subItem.isExternal ? "_blank" : undefined}
                          rel={subItem.isExternal ? "noopener noreferrer" : undefined}
                          onClick={(e) => handleLinkClick(e, subItem.href, subItem.isExternal)}
                          className="flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm text-secondary hover:text-accent-green hover:bg-warm-white transition-colors"
                        >
                          {subItem.label}
                          {subItem.isExternal && <ExternalLink size={12} className="opacity-60" />}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleLinkClick(e, item.href || "", item.isExternal)}
                  className={cn(
                    "text-sm font-medium transition-colors relative py-1 focus-visible:ring-2 focus-visible:ring-accent-green rounded px-1 flex items-center gap-1 group",
                    isScrolled ? "text-secondary hover:text-accent-green" : "text-white/90 hover:text-white"
                  )}
                >
                  {item.label}
                  {item.isExternal && (
                    <ExternalLink size={12} className="opacity-60 group-hover:opacity-100 transition-opacity" />
                  )}
                  {!item.isExternal && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent-green scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Button
              variant={isScrolled ? "primary" : "outline"}
              size="sm"
              onClick={onOpenEnquiry}
              className={cn(
                "gap-2",
                !isScrolled && "border-white text-white hover:bg-white/10"
              )}
            >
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
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-accent-green",
              isScrolled ? "text-primary hover:text-accent-green" : "text-white hover:text-accent-green"
            )}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-primary/45 backdrop-blur-sm z-30"
        />
      )}

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          "lg:hidden fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white border-l border-border shadow-2xl z-40 transition-transform duration-300 transform text-primary",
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
            {navigationData.map((item) => {
              const hasDropdown = !!item.items;

              if (hasDropdown) {
                return (
                  <div key={item.label} className="space-y-1">
                    <div className="font-semibold text-primary/45 uppercase text-[10px] tracking-wider px-2 pt-2">
                      {item.label}
                    </div>
                    <div className="space-y-1 pl-2">
                      {item.items?.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={subItem.href}
                          target={subItem.isExternal ? "_blank" : undefined}
                          rel={subItem.isExternal ? "noopener noreferrer" : undefined}
                          onClick={(e) => handleLinkClick(e, subItem.href, subItem.isExternal)}
                          className="flex items-center justify-between text-sm font-semibold text-primary hover:text-accent-green py-2 transition-colors border-b border-border/40 focus-visible:ring-2 focus-visible:ring-accent-green rounded px-2"
                        >
                          {subItem.label}
                          {subItem.isExternal ? <ExternalLink size={14} /> : <ArrowRight size={14} className="opacity-60" />}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  onClick={(e) => handleLinkClick(e, item.href || "", item.isExternal)}
                  className="flex items-center justify-between text-base font-semibold text-primary hover:text-accent-green py-2 transition-colors border-b border-border/40 focus-visible:ring-2 focus-visible:ring-accent-green rounded px-2"
                >
                  {item.label}
                  {item.isExternal ? <ExternalLink size={16} /> : <ArrowRight size={16} className="opacity-60" />}
                </a>
              );
            })}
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
