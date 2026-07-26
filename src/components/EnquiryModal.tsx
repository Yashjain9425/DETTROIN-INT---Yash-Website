import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle } from "lucide-react";
import { Button } from "./Button";
import { contactData } from "../data/home/contactData";
import { cn } from "../utils/cn";

export interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    grade: "",
    campus: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trap and escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'a[href], button, textarea, input, select, [tabindex="0"]'
        );
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Timeout to wait for animation before focusing
      setTimeout(() => closeButtonRef.current?.focus(), 100);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email format.";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required.";
    } else if (!/^[0-9+() -]{10,15}$/.test(formData.phone.trim())) {
      tempErrors.phone = "Invalid phone number format.";
    }

    if (!formData.grade) tempErrors.grade = "Please select a grade.";
    if (!formData.campus) tempErrors.campus = "Please select a campus.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Mock API call to simulate submit
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            ref={modalRef}
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl z-10"
          >
            {/* Header */}
            <div className="bg-primary px-6 py-4 flex items-center justify-between text-white">
              <h3 id="modal-title" className="text-xl font-bold font-display">
                Admissions Enquiry
              </h3>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                aria-label="Close modal"
                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors focus:ring-2 focus:ring-accent-green-light focus:outline-none"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Panel */}
            <div className="p-6 overflow-y-auto max-h-[80vh]">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <CheckCircle className="text-accent-green mb-4" size={56} />
                  <h4 className="text-2xl font-bold font-display text-primary mb-2">
                    Enquiry Submitted Successfully
                  </h4>
                  <p className="text-muted mb-6 max-w-sm">
                    Thank you for your interest in Pavna School. This is a frontend demo of the admission portal. In a production environment, our admissions officer would contact you shortly.
                  </p>
                  <Button variant="primary" onClick={onClose}>
                    Close Window
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-muted mb-4">
                    Please submit this form to begin the application assessment process or request detailed school prospectus files.
                  </p>

                  {/* Name field */}
                  <div>
                    <label htmlFor="modal-name" className="block text-sm font-semibold text-primary mb-1">
                      Applicant Name *
                    </label>
                    <input
                      id="modal-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={cn(
                        "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all",
                        errors.name ? "border-red-500" : "border-border"
                      )}
                    />
                    {errors.name && (
                      <span id="name-error" className="text-xs text-red-500 mt-1 block">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email & Phone grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-email" className="block text-sm font-semibold text-primary mb-1">
                        Email Address *
                      </label>
                      <input
                        id="modal-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={cn(
                          "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all",
                          errors.email ? "border-red-500" : "border-border"
                        )}
                      />
                      {errors.email && (
                        <span id="email-error" className="text-xs text-red-500 mt-1 block">
                          {errors.email}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="modal-phone" className="block text-sm font-semibold text-primary mb-1">
                        Phone Number *
                      </label>
                      <input
                        id="modal-phone"
                        name="phone"
                        type="text"
                        placeholder="e.g. +91 9999999999"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className={cn(
                          "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all",
                          errors.phone ? "border-red-500" : "border-border"
                        )}
                      />
                      {errors.phone && (
                        <span id="phone-error" className="text-xs text-red-500 mt-1 block">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Grade & Campus grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="modal-grade" className="block text-sm font-semibold text-primary mb-1">
                        Select Grade / Standard *
                      </label>
                      <select
                        id="modal-grade"
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        aria-invalid={!!errors.grade}
                        aria-describedby={errors.grade ? "grade-error" : undefined}
                        className={cn(
                          "w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all",
                          errors.grade ? "border-red-500" : "border-border"
                        )}
                      >
                        <option value="">-- Choose Grade --</option>
                        <option value="montessori">Montessori / Nursery</option>
                        <option value="primary">Primary (Class 1-5)</option>
                        <option value="middle">Middle School (Class 6-8)</option>
                        <option value="high">High School (Class 9-12)</option>
                      </select>
                      {errors.grade && (
                        <span id="grade-error" className="text-xs text-red-500 mt-1 block">
                          {errors.grade}
                        </span>
                      )}
                    </div>
                    <div>
                      <label htmlFor="modal-campus" className="block text-sm font-semibold text-primary mb-1">
                        Select Campus *
                      </label>
                      <select
                        id="modal-campus"
                        name="campus"
                        value={formData.campus}
                        onChange={handleChange}
                        aria-invalid={!!errors.campus}
                        aria-describedby={errors.campus ? "campus-error" : undefined}
                        className={cn(
                          "w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all",
                          errors.campus ? "border-red-500" : "border-border"
                        )}
                      >
                        <option value="">-- Choose Campus --</option>
                        {contactData.campuses.map((campus) => (
                          <option key={campus.id} value={campus.id}>
                            {campus.name}
                          </option>
                        ))}
                      </select>
                      {errors.campus && (
                        <span id="campus-error" className="text-xs text-red-500 mt-1 block">
                          {errors.campus}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="modal-message" className="block text-sm font-semibold text-primary mb-1">
                      Message / Additional Queries
                    </label>
                    <textarea
                      id="modal-message"
                      name="message"
                      rows={3}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full gap-2"
                    >
                      {isSubmitting ? "Submitting Enquiry..." : "Submit Enquiry"}
                      <Send size={16} />
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
