
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import SupportModal from "@/components/SupportModal";

type CTAProps = {
  title?: string;
  description?: string;
  primaryText?: string;
  primaryHref?: string;
  secondaryText?: string;
  onSecondaryClick?: () => void;
  className?: string;
};

export default function CTASection({
  title = "Still have a question?",
  description = "We’re happy to help — reach out and we’ll get back to you shortly.",
  primaryText = "Contact Us",
  primaryHref = "/#contact",
  secondaryText = "Request Support",
  onSecondaryClick,
  className,
}: CTAProps) {
  const [supportModalOpen, setSupportModalOpen] = useState(false);

  return (
    <section
      className={`relative overflow-hidden bg-[#F5FAF8] px-4 py-16 sm:px-6 md:px-8 md:py-20 ${className || ""}`}
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-emerald-200/40 blur-[100px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-cyan-100/60 blur-[100px]" />

      {/* Main CTA Container */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl"
      >
        <div className="relative overflow-hidden rounded-[2rem] border border-[#DCEAE4] bg-white px-6 py-12 shadow-[0_15px_50px_rgba(23,43,58,0.07)] sm:px-10 sm:py-16 md:px-16">

          {/* Decorative Gradient */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#7DDA58]/[0.07] blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-4xl text-center">

            {/* Top Badge */}
            {/* Heading */}
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
              {title}
            </h2>

            {/* Description */}
            <p className="mx-auto mb-9 mt-5 max-w-2xl text-sm leading-8 text-[#536777] sm:text-base md:text-lg">
              {description}
            </p>

            {/* Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* Primary Button */}
              {primaryText && (
                <Link
                  href={primaryHref}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7DDA58] px-7 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(7,135,101,0.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#066F54] hover:shadow-[0_12px_25px_rgba(7,135,101,0.30)] sm:w-auto"
                >
                  {primaryText}

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}

              {/* Secondary Button */}
              <button
                type="button"
                onClick={() =>
                  onSecondaryClick
                    ? onSecondaryClick()
                    : setSupportModalOpen(true)
                }
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#7DDA58]/30 bg-white px-7 py-3.5 text-sm font-bold text-[#7DDA58] transition-all duration-300 hover:-translate-y-1 hover:border-[#7DDA58] hover:bg-[#EAF7F1] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />

                {secondaryText}
              </button>
            </div>

          </div>
        </div>
      </motion.div>

      {!onSecondaryClick && (
        <SupportModal
          open={supportModalOpen}
          onClose={() => setSupportModalOpen(false)}
        />
      )}
    </section>
  );
}
