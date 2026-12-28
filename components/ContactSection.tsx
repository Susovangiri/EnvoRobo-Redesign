"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Navigation,
} from "lucide-react";

// ==========================================
// CONTACT INFORMATION
// ==========================================

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Address",
    subtitle: "Visit Our Office",
    details: [
      "18, Rabindra Sarani, Tetla Bazar, Poddar Court, near Tea Board of India, Kolkata, West Bengal 700001",
    ],
    links: [
      "https://www.google.com/maps/search/?api=1&query=18+Rabindra+Sarani+Tetla+Bazar+Kolkata+West+Bengal+700001",
    ],
    linkText: "Get Directions",
    color: "#7DDA58",
  },
  {
    icon: Phone,
    title: "Phone Number",
    subtitle: "Talk to Our Team",
    details: ["+91 62923 00307", "+91 1800 833 8255", "+91 91473 34733"],
    links: ["tel:+916292300307", "tel:18008338255", "tel:+919147334733"],
    linkText: "Call Us",
    color: "#7DDA58",
  },
  {
    icon: Mail,
    title: "Email Address",
    subtitle: "Send Us an Email",
    details: ["info@envorobo.com", "support@envorobo.com"],
    links: ["mailto:info@envorobo.com", "mailto:support@envorobo.com"],
    linkText: "Send Email",
    color: "#7DDA58",
  },
  {
    icon: Clock,
    title: "Working Hours",
    subtitle: "We Are Here to Help",
    details: ["Mon - Sat: 10:00 AM - 7:00 PM", "Sunday: Closed"],
    links: [],
    linkText: "Available Monday - Saturday",
    color: "#7DDA58",
  },
];

// ==========================================
// ORBIT POSITIONS
// ==========================================

const getOrbitPosition = (index: number) => {
  const positions = [
    { top: "50%", left: "7%" },
    { top: "7%", left: "50%" },
    { top: "50%", left: "93%" },
    { top: "93%", left: "50%" },
  ];

  return positions[index];
};

// ==========================================
// CONTACT SECTION
// ==========================================

export default function ContactSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % contactInfo.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered]);

  const active = contactInfo[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section
      id="contact"
      className="relative isolate min-h-screen overflow-hidden bg-white px-5 pt-4 pb-16 text-[#172B3A] sm:px-8 sm:pt-6 lg:py-20"
    >
      {/* ================================== */}
      {/* BACKGROUND DESIGN */}
      {/* ================================== */}

      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,43,58,.12) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,.12) 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-[#7DDA58]/10 blur-[130px]" />

        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-emerald-500/10 blur-[130px]" />

        <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7DDA58]/[0.035] blur-[120px]" />

        <Image
          src="/assets/contact us hero section.png"
          alt="Contact Us Hero Background"
          fill
          className="object-cover object-center opacity-80 brightness-115"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/65" />
      </div>

      {/* ================================== */}
      {/* COMPLETE CONTENT */}
      {/* ================================== */}

      <div className="relative z-10 mx-auto max-w-7xl translate-y-0 lg:-translate-y-[70px]">
        {/* ================================== */}
        {/* SECTION HEADING */}
        {/* ================================== */}

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-12"
        >
          <div className="relative z-10">
            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172B3A] sm:text-5xl lg:text-6xl">
              Contact <span className="text-[#7DDA58]">Us</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-7 text-slate-700 sm:text-base">
              Have questions or need assistance? Our team is ready to help you
              with smart GPS tracking solutions and personalized support.
            </p>
          </div>
        </motion.div>

        {/* ================================== */}
        {/* MAIN CONTENT */}
        {/* ================================== */}

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* ================================== */}
          {/* LEFT SIDE - ORBITAL ANIMATION */}
          {/* ================================== */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex w-full items-center justify-center"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[430px]">
              {/* OUTER ORBIT */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 35,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[4%] rounded-full border border-[#7DDA58]/20"
              />

              {/* SECOND ORBIT */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 28,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[12%] rounded-full border border-dashed border-[#7DDA58]/30"
              />

              {/* INNER ORBIT */}

              <div className="absolute inset-[23%] rounded-full border border-[#7DDA58]/20" />

              {/* DECORATIVE GLOW */}

              <div className="absolute inset-[25%] rounded-full bg-[#7DDA58]/[0.04] blur-2xl" />

              {/* CENTER EN VOROBO */}

              <div className="absolute inset-[31%] z-10 flex items-center justify-center rounded-full border border-[#7DDA58]/25 bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1] shadow-[0_0_70px_rgba(7,135,101,0.12)]">
                <div className="flex flex-col items-center justify-center text-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      opacity: [0.8, 1, 0.8],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl border border-[#7DDA58]/20 bg-[#7DDA58]/10 sm:h-14 sm:w-14"
                  >
                    <Navigation
                      size={26}
                      className="text-[#7DDA58] sm:h-8 sm:w-8"
                    />
                  </motion.div>

                  <h3 className="text-sm font-bold tracking-wider text-[#172B3A] sm:text-xl">
                    Envo<span className="text-[#7DDA58]">Robo</span>
                  </h3>

                  <p className="mt-1 text-[6px] font-medium tracking-[0.2em] text-slate-600 sm:text-[9px] sm:tracking-[0.25em]">
                    CONNECT WITH US
                  </p>
                </div>
              </div>

              {/* ROTATING ICON ORBIT */}

              <motion.div
                className="absolute inset-0 z-20"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 24,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activeIndex === index;
                  const position = getOrbitPosition(index);

                  return (
                    <div
                      key={item.title}
                      className="absolute"
                      style={{
                        top: position.top,
                        left: position.left,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <motion.button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        animate={{ rotate: -360 }}
                        transition={{
                          duration: 24,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        whileHover={{ scale: 1.12 }}
                        whileTap={{ scale: 0.94 }}
                        aria-label={item.title}
                        aria-pressed={isActive}
                        className="relative flex h-14 w-14 items-center justify-center rounded-full border bg-white transition-all duration-300 sm:h-[72px] sm:w-[72px]"
                        style={{
                          borderColor: isActive
                            ? item.color
                            : "rgba(148,163,184,0.35)",
                          background: isActive ? "#EAF7F1" : "#FFFFFF",
                          boxShadow: isActive
                            ? `0 0 30px ${item.color}30`
                            : "0 0 18px rgba(7,135,101,0.06)",
                        }}
                      >
                        <Icon
                          size={25}
                          className="sm:h-[29px] sm:w-[29px]"
                          style={{
                            color: isActive ? item.color : "#64748b",
                          }}
                        />

                        {isActive && (
                          <motion.span
                            layoutId="active-ring"
                            className="absolute -inset-2 rounded-full border"
                            style={{
                              borderColor: item.color,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 200,
                              damping: 20,
                            }}
                          />
                        )}
                      </motion.button>
                    </div>
                  );
                })}
              </motion.div>

              {/* DECORATIVE DOTS */}

              <div className="absolute left-[15%] top-[22%] h-2 w-2 rounded-full bg-[#7DDA58] shadow-[0_0_12px_#7DDA58]" />

              <div className="absolute bottom-[19%] right-[18%] h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />

              <div className="absolute right-[20%] top-[17%] h-1.5 w-1.5 rounded-full bg-teal-400" />

              <div className="absolute bottom-[20%] left-[18%] h-1.5 w-1.5 rounded-full bg-emerald-300" />
            </div>
          </motion.div>

          {/* ================================== */}
          {/* RIGHT SIDE - CONTACT DETAILS */}
          {/* ================================== */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.15,
            }}
            className="flex w-full items-center justify-center"
          >
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-[480px] overflow-hidden rounded-3xl border border-[#7DDA58]/25 bg-gradient-to-br from-[#EAF7F1]/80 via-white to-[#EAF7F1]/50 p-6 shadow-[0_15px_60px_rgba(7,135,101,0.08)] sm:p-8"
            >
              {/* DYNAMIC GLOW */}

              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[90px]"
                style={{
                  backgroundColor: `${active.color}12`,
                }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.title}
                  initial={{
                    opacity: 0,
                    y: 18,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -18,
                  }}
                  transition={{
                    duration: 0.35,
                  }}
                  className="relative z-10 flex flex-col"
                >
                  {/* ICON + TITLE ROW */}

                  <div className="mb-5 flex items-center gap-4 sm:gap-5">
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border sm:h-[72px] sm:w-[72px]"
                      style={{
                        color: active.color,
                        borderColor: `${active.color}40`,
                        backgroundColor: `${active.color}10`,
                      }}
                    >
                      <Image
                        src="/logo/app-logo.png"
                        alt="EnvoRobo App Logo"
                        width={64}
                        height={64}
                        className="h-full w-full rounded-xl object-contain p-1.5"
                      />
                    </div>

                    <div className="min-w-0">
                      <p
                        className="mb-1 text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
                        style={{
                          color: active.color,
                        }}
                      >
                        {active.subtitle}
                      </p>

                      <h3 className="text-2xl font-bold text-[#172B3A] sm:text-3xl">
                        {active.title}
                      </h3>
                    </div>
                  </div>

                  {/* CONTACT DETAILS */}

                  <div className="mb-5 space-y-3">
                    {active.details.map((detail, index) => (
                      <div
                        key={detail}
                        className="text-sm font-medium leading-relaxed text-slate-600 sm:text-base"
                      >

                        {active.links[index] ? (
                          <a
                            href={active.links[index]}
                            target={
                              active.links[index].startsWith("https")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              active.links[index].startsWith("https")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="break-words transition-colors hover:text-[#7DDA58]"
                          >
                            {detail}
                          </a>
                        ) : (
                          <span>{detail}</span>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* ACTION BUTTON */}

                  <div className="mt-auto pt-7">
                    {active.links.length > 0 && (
                      <a
                        href={active.links[0]}
                        target={activeIndex === 0 ? "_blank" : undefined}
                        rel={
                          activeIndex === 0 ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex items-center gap-3 rounded-full bg-[#7DDA58] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#7DDA58]/15 transition-all hover:gap-5 hover:bg-[#056B51]"
                      >
                        {active.linkText}

                        <ArrowUpRight size={18} />
                      </a>
                    )}

                    {/* WORKING HOURS BADGE */}

                    {active.links.length === 0 && (
                      <div
                        className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-xs font-bold"
                        style={{
                          color: active.color,
                          borderColor: `${active.color}40`,
                          backgroundColor: `${active.color}10`,
                        }}
                      >
                        <Clock size={15} />

                        {active.linkText}
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
