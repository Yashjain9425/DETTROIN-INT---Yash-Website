import React, { useState } from "react";
import { contactData } from "../../data/home/contactData";
import { SectionHeading } from "../../components/SectionHeading";
import { MapPin, Send, CheckCircle, ExternalLink } from "lucide-react";
import { Button } from "../../components/Button";
import { cn } from "../../utils/cn";

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeCampus, setActiveCampus] = useState(contactData.campuses[0].id);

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

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section className="py-20 bg-white" id="contact-enquiry">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <SectionHeading
          tag="Campuses & Admissions"
          title="Begin Your Journey at Pavna"
          subtitle="Explore our three specialized regional campuses or submit an admissions inquiry form to schedule an aptitude assessment."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
          
          {/* Left Column: Campuses Directory (7 Cols) */}
          <div className="lg:col-span-7 space-y-6" id="campuses">
            <h3 className="text-xl font-bold font-display text-primary mb-2">
              Our Campus Locations
            </h3>

            <div className="space-y-4">
              {contactData.campuses.map((campus) => {
                const isActive = activeCampus === campus.id;

                return (
                  <button
                    key={campus.id}
                    onClick={() => setActiveCampus(campus.id)}
                    className={cn(
                      "w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-start gap-4 focus:outline-none focus:ring-2 focus:ring-accent-green",
                      isActive
                        ? "bg-primary text-white border-primary shadow-md scale-[1.01]"
                        : "bg-warm-white text-primary border-border hover:border-accent-green/30"
                    )}
                  >
                    <div
                      className={cn(
                        "p-2.5 rounded-lg flex-shrink-0 mt-0.5",
                        isActive ? "bg-accent-green text-white" : "bg-primary/5 text-primary"
                      )}
                    >
                      <MapPin size={20} />
                    </div>

                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-base font-sans leading-tight">
                          {campus.name}
                        </h4>
                        <a
                          href={campus.mapLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={cn(
                            "text-xs font-semibold inline-flex items-center gap-1 hover:underline",
                            isActive ? "text-accent-green-light" : "text-accent-green"
                          )}
                        >
                          Map <ExternalLink size={12} />
                        </a>
                      </div>
                      <p className={cn("text-xs font-semibold font-sans uppercase tracking-wider", isActive ? "text-accent-green-light" : "text-accent-green")}>
                        {campus.curriculum}
                      </p>
                      <p className={cn("text-sm font-sans font-light leading-relaxed", isActive ? "text-white/80" : "text-muted")}>
                        {campus.address}, Pin - {campus.pin}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form (5 Cols) */}
          <div className="lg:col-span-5 bg-warm-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm">
            <h3 className="text-xl font-bold font-display text-primary mb-4">
              Quick Admissions Enquiry
            </h3>

            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-8 text-center space-y-4">
                <CheckCircle className="text-accent-green" size={48} />
                <h4 className="text-lg font-bold font-display text-primary">
                  Inquiry Logged
                </h4>
                <p className="text-xs text-muted max-w-xs leading-relaxed">
                  Thank you for testing the Pavna School redesign demo. In a live system, this request would be transmitted directly to our student admissions registrar.
                </p>
                <Button variant="outline" size="sm" onClick={() => { setIsSuccess(false); setFormData({ name: "", email: "", phone: "", message: "" }); }}>
                  Send Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-primary mb-1">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={cn(
                      "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent bg-white outline-none text-sm transition-all",
                      errors.name ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.name && (
                    <span id="contact-name-error" className="text-xs text-red-500 mt-1 block">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-primary mb-1">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={cn(
                      "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent bg-white outline-none text-sm transition-all",
                      errors.email ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.email && (
                    <span id="contact-email-error" className="text-xs text-red-500 mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-primary mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="text"
                    placeholder="e.g. +91 9999999999"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    className={cn(
                      "w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-accent-green focus:border-transparent bg-white outline-none text-sm transition-all",
                      errors.phone ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.phone && (
                    <span id="contact-phone-error" className="text-xs text-red-500 mt-1 block">
                      {errors.phone}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-primary mb-1">
                    Your Message / Query
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-border rounded-lg bg-white focus:ring-2 focus:ring-accent-green focus:border-transparent outline-none text-sm transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <div>
                  <Button
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    className="w-full gap-2 text-sm py-2"
                  >
                    {isSubmitting ? "Sending..." : "Submit Enquiry"}
                    <Send size={14} />
                  </Button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
