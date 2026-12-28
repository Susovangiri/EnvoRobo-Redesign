
"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do I really need a GPS tracker?",
      answer:
        "Yes! GPS trackers help you stay in control, keep your vehicles and valuable assets safe, and get instant updates wherever you go. They provide accurate location information, security alerts and peace of mind for personal and business use.",
    },
    {
      question: "What are the benefits of real-time tracking for users?",
      answer:
        "Real-time GPS tracking benefits customers by providing instant updates on location and status, improving security and visibility. It helps avoid delays with accurate location and route information, saving time and reducing stress. Users gain peace of mind, better control and a smoother experience through continuous monitoring.",
    },
    {
      question: "Can GPS tracking show the exact location on Google Maps?",
      answer:
        "GPS tracking integrates with Google Maps to display your vehicle's real-time location on an interactive map. You can see where your vehicle is, monitor its movement and respond quickly to unexpected activity, helping improve security and control.",
    },
    {
      question: "What features does the GPS tracking system offer?",
      answer:
        "Our GPS tracking system offers real-time location tracking, geo-fencing alerts, remote engine lock, ignition alerts, speed monitoring, vehicle history playback, fuel monitoring and mobile app access. These features help improve security, reduce operating costs and keep you connected to your vehicles.",
    },
    {
      question: "How does continuous GPS monitoring protect valuable assets?",
      answer:
        "EnvoRobo's continuous GPS tracking helps protect your assets by providing real-time location visibility and instant alerts about unexpected movement. This allows you to respond quickly to suspicious activity and maintain better control over your valuable vehicles and assets.",
    },
    {
      question: "What role does GPS historical information play in business management?",
      answer:
        "EnvoRobo GPS uses historical location data to help businesses understand vehicle movement, identify inefficient routes, monitor stops and analyze journey patterns. These insights support better planning, cost reduction and smarter operational decisions.",
    },
    {
      question: "How can GPS tracking improve fleet management?",
      answer:
        "EnvoRobo GPS tracking improves fleet management through real-time location updates, route monitoring and driver behavior insights. It helps businesses reduce unnecessary fuel expenses, improve vehicle utilization, enhance safety and increase overall operational efficiency.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="
        relative scroll-mt-[88px] overflow-hidden
        bg-white
        px-4 pt-0 pb-16
        sm:px-6
        md:px-8 md:pt-0 md:pb-20
        lg:py-24
        scroll-mt-24
      "
    >
      {/* BACKGROUND DECORATION */}

      <div className="
        pointer-events-none absolute
        -left-32 top-20 h-80 w-80
        rounded-full bg-[#EAF7F1]
        opacity-60 blur-3xl
      " />

      <div className="
        pointer-events-none absolute
        -right-32 bottom-10 h-96 w-96
        rounded-full bg-[#EAF7F1]
        opacity-50 blur-3xl
      " />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
          {/* LEFT COLUMN: STICKY HEADER & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28"
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
              Frequently Asked{" "}
              <span className="text-[#7DDA58]">Questions</span>
            </h2>

            <p className="mt-4 max-w-md text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
              Find answers to common questions about our GPS tracking
              solutions and services.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#172B3A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#7DDA58]"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: CHAT-BUBBLE FAQ LIST */}
          <div className="flex flex-col space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={index} className="flex flex-col gap-2.5">
                  {/* Question Bubble (Left) */}
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className={`self-start max-w-[92%] cursor-pointer rounded-2xl border px-5 py-3.5 text-left text-sm font-semibold transition-all duration-200 sm:text-[15px] ${
                      isOpen
                        ? "border-[#7DDA58]/40 bg-[#EAF7F1] text-[#7DDA58] shadow-sm"
                        : "border-slate-200/80 bg-white text-[#172B3A] shadow-sm hover:border-[#7DDA58]/30 hover:bg-[#F8FBFA]"
                    }`}
                  >
                    {faq.question}
                  </button>

                  {/* Answer Bubble (Right) */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="self-end ml-auto max-w-[90%] rounded-2xl bg-[#172B3A] px-5 py-4 text-sm leading-relaxed text-white shadow-md sm:text-[15px]"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
