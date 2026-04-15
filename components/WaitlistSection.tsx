"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";

export default function WaitlistSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    submit: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  function validate() {
    let isValid = true;
    const newErrors = { name: "", email: "", phone: "", submit: "" };

    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedEmail)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    }

    const trimmedPhone = formData.phone.trim();
    if (trimmedPhone && !/^[+]?[\d\s\-()]{7,20}$/.test(trimmedPhone)) {
      newErrors.phone = "Enter a valid phone number";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "", submit: "" }));
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    try {
      const emailToSubmit = formData.email.trim().toLowerCase();
      const { error } = await supabase.from("waitlist_users").insert({
        name: formData.name.trim(),
        email: emailToSubmit,
        phone: formData.phone.trim() || null,
      });

      if (error) {
        if (error.code === "23505") { // Unique constraint violation in Postgres
          setErrors((prev) => ({ ...prev, submit: "You're already on the waitlist 👀" }));
        } else {
          setErrors((prev) => ({ ...prev, submit: "Something went wrong. Please try again." }));
          console.error("Waitlist insertion error:", error);
        }
        return;
      }

      setSubmittedEmail(emailToSubmit);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "" }); // Clear form on success
    } catch (err) {
      console.error("Waitlist error:", err);
      setErrors((prev) => ({ ...prev, submit: "Something went wrong. Please try again." }));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section
      id="waitlist"
      className="flex flex-col items-center px-6 py-16 md:py-24"
    >
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            /* ── Success state ── */
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="rounded-none border border-black/10 bg-white/60 backdrop-blur-sm p-10 md:p-12">
                {/* Checkmark */}
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#CC0000]/10">
                  <svg
                    className="h-8 w-8 text-[#CC0000]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <h3 className="font-bebas text-3xl tracking-wide text-black/90 md:text-4xl">
                  YOU&apos;RE IN
                </h3>
                <p className="mt-4 font-inter text-sm leading-relaxed text-black/50">
                  We&apos;ll notify you at{" "}
                  <span className="font-medium text-black/70">
                    {submittedEmail}
                  </span>{" "}
                  when it&apos;s time. Stay tuned.
                </p>
                <div className="mt-8">
                   <Button 
                     onClick={() => setIsSubmitted(false)}
                     variant="outline" 
                     className="w-full text-sm font-inter tracking-wide"
                   >
                     REJOIN WAITLIST
                   </Button>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ── Form state ── */
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.8,
                delay: 1.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-center"
            >
              {/* Header */}
              <h2 className="font-bebas text-3xl tracking-wide text-black/90 md:text-4xl">
                JOIN THE WAITLIST
              </h2>
              <p className="mx-auto mt-3 max-w-sm font-inter text-sm leading-relaxed text-black/45">
                Be the first to own modular footwear. Limited spots for the
                first drop.
              </p>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-4 text-left"
                noValidate
              >
                <Input
                  id="waitlist-name"
                  name="name"
                  type="text"
                  label="Name *"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  error={errors.name}
                  aria-label="Full name"
                />

                <Input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  label="Email *"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  error={errors.email}
                  aria-label="Email address"
                />

                <Input
                  id="waitlist-phone"
                  name="phone"
                  type="tel"
                  label="Phone (optional)"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  autoComplete="tel"
                  error={errors.phone}
                  aria-label="Phone number"
                />

                {errors.submit && (
                  <p className="font-inter text-sm text-[#CC0000] text-center pt-2">
                    {errors.submit}
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  isLoading={isLoading}
                  className="w-full mt-2"
                >
                  JOIN WAITLIST
                </Button>

                <p className="font-inter text-xs text-black/30 text-center pt-2">
                  No spam. We&apos;ll only reach out when it&apos;s time.
                </p>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
