import React from "react";
import { ArrowUp } from "lucide-react";
import { navigationData } from "../data/home/navigationData";

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-accent-green/30 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4 lg:col-span-1">
            <div className="flex items-center gap-3">
              <svg width="36" height="36" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="10" width="80" height="80" rx="40" fill="#FAF9F6" />
                <path
                  d="M50 25 L75 40 L75 60 L50 75 L25 60 L25 40 Z"
                  stroke="#2D6A4F"
                  strokeWidth="6"
                  strokeLinejoin="round"
                />
                <circle cx="50" cy="50" r="10" fill="#0B1B3D" />
              </svg>
              <span className="font-bold text-base font-display tracking-tight text-white">
                PAVNA SCHOOL
              </span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed font-light">
              Founded in 1998 by Shri Pawan Jain (Founder, Pavna Group), Pavna School (formerly DPS Aligarh) shapes young minds in a supportive environment.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/PavnaSchool"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook page"
                className="text-white/60 hover:text-accent-green-light hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://www.instagram.com/pavnaschool"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram profile"
                className="text-white/60 hover:text-accent-green-light hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://www.youtube.com/c/PavnaSchool"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit YouTube channel"
                className="text-white/60 hover:text-accent-green-light hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Columns 2-5: Dynamic Nav items */}
          {navigationData.map((col) => {
            const isLink = !col.items;
            
            if (isLink) return null;

            return (
              <div key={col.label}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-accent-green-light mb-4">
                  {col.label === "Our Alumni" ? "STUDENT & ALUMNI" : col.label}
                </h4>
                <ul className="space-y-2">
                  {col.items?.map((subItem) => (
                    <li key={subItem.label}>
                      <a
                        href={subItem.href}
                        target={subItem.isExternal ? "_blank" : undefined}
                        rel={subItem.isExternal ? "noopener noreferrer" : undefined}
                        onClick={(e) => {
                          if (!subItem.isExternal) {
                            e.preventDefault();
                            if (subItem.href.startsWith("/")) {
                              window.history.pushState(null, "", subItem.href);
                              window.dispatchEvent(new Event("popstate"));
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            } else {
                              const targetElement = document.querySelector(subItem.href);
                              if (targetElement) {
                                targetElement.scrollIntoView({ behavior: "smooth" });
                              } else {
                                if (window.location.pathname !== "/") {
                                  window.history.pushState(null, "", "/" + subItem.href);
                                  window.dispatchEvent(new Event("popstate"));
                                  setTimeout(() => {
                                    document.querySelector(subItem.href)?.scrollIntoView({ behavior: "smooth" });
                                  }, 100);
                                }
                              }
                            }
                          }
                        }}
                        className="text-xs text-white/70 hover:text-white transition-colors py-1 block focus:outline-none focus:ring-1 focus:ring-accent-green-light rounded font-light"
                      >
                        {subItem.label}
                      </a>
                    </li>
                  ))}
                  {/* Append Contact Us to About Us column to match original structure */}
                  {col.label === "About Us" && (
                    <li>
                      <a
                        href="#campuses"
                        onClick={(e) => {
                          e.preventDefault();
                          const targetElement = document.querySelector("#campuses");
                          if (targetElement) {
                            targetElement.scrollIntoView({ behavior: "smooth" });
                          } else {
                            if (window.location.pathname !== "/") {
                              window.history.pushState(null, "", "/#campuses");
                              window.dispatchEvent(new Event("popstate"));
                              setTimeout(() => {
                                document.querySelector("#campuses")?.scrollIntoView({ behavior: "smooth" });
                              }, 100);
                            }
                          }
                        }}
                        className="text-xs text-white/70 hover:text-white transition-colors py-1 block focus:outline-none focus:ring-1 focus:ring-accent-green-light rounded font-light"
                      >
                        Contact Us
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            );
          })}

        </div>

        {/* Bottom footer bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-2 sm:gap-1 text-center sm:text-left">
            <p className="text-xs text-white/50">
              © 2026 Pavna School. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-3 gap-y-1 text-[10px] text-white/40">
              <a href="https://pavnaschoolaligarh.com/privacy-policy/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>|</span>
              <a href="https://pavnaschoolaligarh.com/term-and-condition/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms of Service</a>
              <span>|</span>
              <a href="https://pavnaschoolaligarh.com/sitemap/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Sitemap</a>
              <span>|</span>
              <a href="https://mediagarh.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-semibold text-accent-green-light">Mediagarh</a>
            </div>
          </div>
          <button
            onClick={handleScrollToTop}
            aria-label="Scroll back to top of page"
            className="bg-accent-green hover:bg-accent-green-light text-white p-2.5 rounded-full transition-all hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-accent-green-light"
          >
            <ArrowUp size={18} />
          </button>
        </div>

      </div>
    </footer>
  );
};
