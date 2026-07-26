import React from "react";
import { Phone, Mail, ArrowUp, MapPin } from "lucide-react";
import { contactData } from "../data/home/contactData";
import { navigationData } from "../data/home/navigationData";

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t-4 border-accent-green font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1: Brand details */}
          <div className="space-y-4">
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
              <span className="font-bold text-lg font-display tracking-tight text-white">
                PAVNA SCHOOL
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Formerly known as Delhi Public School, Aligarh (DPS Aligarh). Born from the dream of Shri Pawan Jain, managed by Pt. Kailash Chand Jain Keshav Dev Jain Educational Trust.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Facebook page"
                className="text-white/60 hover:text-accent-green-light hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Instagram profile"
                className="text-white/60 hover:text-accent-green-light hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit YouTube channel"
                className="text-white/60 hover:text-accent-green-light hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-accent-green-light rounded-full p-1.5"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-green-light mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navigationData.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    onClick={(e) => {
                      if (!item.isExternal) {
                        e.preventDefault();
                        document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="text-sm text-white/70 hover:text-white transition-colors py-1 block focus:outline-none focus:ring-1 focus:ring-accent-green-light rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-green-light mb-4">
              Get in Touch
            </h4>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-accent-green-light mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/50 leading-none">Admission Desk</p>
                <a
                  href={`tel:${contactData.phone.replace(/\s+/g, "")}`}
                  className="text-sm text-white/80 hover:text-white focus:outline-none focus:ring-1 focus:ring-accent-green-light"
                >
                  {contactData.phone}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-accent-green-light mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs text-white/50 leading-none">Email Address</p>
                <a
                  href={`mailto:${contactData.email}`}
                  className="text-sm text-white/80 hover:text-white focus:outline-none focus:ring-1 focus:ring-accent-green-light"
                >
                  {contactData.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Main Campus */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent-green-light mb-4">
              Main Campus
            </h4>
            <div className="flex items-start gap-2">
              <MapPin size={18} className="text-accent-green-light mt-0.5 flex-shrink-0" />
              <p className="text-sm text-white/75 leading-relaxed">
                {contactData.campuses[0].address}, Aligarh, UP - {contactData.campuses[0].pin}
              </p>
            </div>
            <a
              href={contactData.campuses[0].mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-accent-green-light hover:text-white underline inline-flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-accent-green-light"
            >
              Get Location Map
            </a>
          </div>

        </div>

        {/* Bottom footer bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50 text-center sm:text-left">
            © {new Date().getFullYear()} Pavna School, Aligarh. All rights reserved. Managed by Pt. Kailash Chand Jain Keshav Dev Jain Educational Trust.
          </p>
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
