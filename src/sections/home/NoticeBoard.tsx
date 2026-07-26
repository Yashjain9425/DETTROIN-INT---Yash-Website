import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { noticesData } from "../../data/home/noticesData";
import { SectionHeading } from "../../components/SectionHeading";
import { Calendar, FileText, ChevronDown, Download, AlertCircle, ExternalLink } from "lucide-react";
import { cn } from "../../utils/cn";

export const NoticeBoard: React.FC = () => {
  const [openNoticeId, setOpenNoticeId] = useState<string | null>(null);

  const toggleNotice = (id: string) => {
    setOpenNoticeId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-20 bg-warm-white border-y border-border" id="notices">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <SectionHeading
          tag="Notices & Announcements"
          title="Important School Documents"
          subtitle="Access official calendar schedules, curriculum guidelines, policy manuals, and mandatory public disclosures."
          align="center"
        />

        {/* Notices list container */}
        <div className="space-y-4 mt-8" role="tablist" aria-label="School Notices Accordion">
          {noticesData.map((notice) => {
            const isOpen = openNoticeId === notice.id;

            return (
              <div
                key={notice.id}
                className={cn(
                  "border rounded-xl bg-white transition-all overflow-hidden",
                  isOpen ? "border-accent-green shadow-sm" : "border-border hover:border-accent-green/30"
                )}
              >
                {/* Accordion Trigger Header */}
                <button
                  role="tab"
                  aria-selected={isOpen}
                  aria-controls={`panel-${notice.id}`}
                  onClick={() => toggleNotice(notice.id)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <div className="flex items-start gap-4">
                    {/* Notice Icon based on category */}
                    <div
                      className={cn(
                        "p-2.5 rounded-lg flex-shrink-0 mt-0.5",
                        notice.isImportant
                          ? "bg-amber-100 text-amber-700"
                          : "bg-primary/5 text-primary"
                      )}
                    >
                      {notice.category === "Academic" ? (
                        <Calendar size={18} />
                      ) : (
                        <FileText size={18} />
                      )}
                    </div>

                    <div className="space-y-1">
                      {/* Category Badge & Date */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/5 text-primary px-2 py-0.5 rounded">
                          {notice.category}
                        </span>
                        <span className="text-xs text-muted font-sans font-light">
                          {notice.date}
                        </span>
                        {notice.isImportant && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-widest bg-red-50 text-red-600 border border-red-100 px-1.5 py-0.5 rounded">
                            <AlertCircle size={10} /> Urgent
                          </span>
                        )}
                      </div>
                      {/* Notice Title */}
                      <h3 className="font-bold text-sm sm:text-base text-primary font-sans leading-snug">
                        {notice.title}
                      </h3>
                    </div>
                  </div>

                  <ChevronDown
                    size={20}
                    className={cn(
                      "text-primary/60 transition-transform duration-300 ml-4 flex-shrink-0",
                      isOpen && "rotate-180 text-accent-green"
                    )}
                  />
                </button>

                {/* Accordion Expandable Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${notice.id}`}
                      role="tabpanel"
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-border bg-warm-white/30 text-xs sm:text-sm text-secondary font-sans leading-relaxed space-y-3">
                        <p>
                          Official declaration regarding the document titled <strong>{notice.title}</strong>, published by the Pavna School administration for the academic session.
                        </p>
                        {notice.fileUrl && (
                          <div className="pt-2">
                            <a
                              href={notice.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 bg-accent-green hover:bg-accent-green-light text-white font-semibold px-4 py-2 rounded-lg transition-colors focus:ring-2 focus:ring-accent-green focus:outline-none"
                            >
                              <Download size={14} />
                              Download Document / Visit Link
                              <ExternalLink size={12} className="opacity-80" />
                            </a>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
