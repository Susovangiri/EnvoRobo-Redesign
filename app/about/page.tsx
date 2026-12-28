
"use client";

import { useEffect, useState } from "react";
import AgentRelay from "@/components/AgentRelay";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

import {
  MapPin,
  Zap,
  ShieldCheck,
  Radio,
  ArrowDown,
  Activity,
  Navigation,
} from "lucide-react";

// =====================================
// COLORS
// =====================================

const GREEN = "#7DDA58";
const NAVY = "#172B3A";

// =====================================
// TIMELINE DATA
// =====================================

const milestones = [
  {
    year: "2021",
    title: "The Dawn of Ayka Engineering Solution",
    description:
      "Established as a partnership firm specializing in DCS, PLC, SCADA, Batch Control, CCTV, Fire Alarm, and EPABX systems with expert repair and maintenance.",
  },
  {
    year: "2024",
    title: "The Royal Transformation to Ayka Engitech Pvt Ltd",
    description:
      "Incorporated in June 2024, elevating innovation in GPS technology while honoring precision and dependability.",
  },
  {
    year: "2025 to Present",
    title: "The Grand Unveiling of Envorobo",
    description:
      "Launched Envorobo GPS tracking under Ayka Engitech.",
  },
];

// =====================================
// TIMELINE SECTION
// =====================================

function TimelineSection() {
  const [selectedId, setSelectedId] = useState("2021");

  useEffect(() => {
    const ids = milestones.map((m) => m.year);
    const timer = setInterval(() => {
      setSelectedId((prev) => {
        const nextIdx = (ids.indexOf(prev) + 1) % ids.length;
        return ids[nextIdx];
      });
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const journeyAgents = milestones.map((m, idx) => ({
    id: m.year,
    name: m.year,
    task: "",
    color: idx === 0 ? "#7DDA58" : idx === 1 ? "#00CBE7" : "#10b981",
  }));

  return (
    <section className="relative bg-white px-4 pb-12 pt-4 text-[#172B3A] sm:px-6 sm:pt-6 md:px-8 md:py-16">
      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#7DDA58]">
            Our Journey
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
            A Legacy of Innovation and Trust
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm font-medium text-slate-600 sm:text-base">
            Tracing our growth, engineering milestones, and smart mobility vision.
          </p>
        </motion.div>

        {/* AgentRelay Interactive Journey */}
        <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-3xl border border-slate-200/80 bg-[#F8FBFA] p-6 shadow-sm sm:p-10 lg:grid-cols-[auto_1fr] lg:gap-0">
          <div className="flex justify-center">
            <AgentRelay
              agents={journeyAgents}
              value={selectedId}
              onChange={setSelectedId}
              label="Journey"
              width={320}
              rowHeight={148}
              spacing={16}
            />
          </div>

          <div className="space-y-4">
            {milestones.map((milestone) => {
              const isActive = milestone.year === selectedId;
              return (
                <motion.div
                  key={milestone.year}
                  animate={{
                    scale: isActive ? 1.03 : 0.98,
                    x: isActive ? 8 : 0,
                    opacity: isActive ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className={`rounded-2xl border p-5 transition-colors duration-300 ${
                    isActive
                      ? milestone.year === "2024"
                        ? "border-[#00CBE7] bg-white shadow-lg shadow-[#00CBE7]/15 ring-2 ring-[#00CBE7]/20"
                        : milestone.year === "2025 to Present"
                          ? "border-[#10b981] bg-white shadow-lg shadow-[#10b981]/15 ring-2 ring-[#10b981]/20"
                          : "border-[#7DDA58] bg-white shadow-lg shadow-[#7DDA58]/15 ring-2 ring-[#7DDA58]/20"
                      : "border-slate-200/80 bg-white/80 shadow-sm"
                  }`}
                >
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold transition-colors duration-300 ${
                      isActive
                        ? milestone.year === "2024"
                          ? "bg-[#00CBE7] text-white"
                          : milestone.year === "2025 to Present"
                            ? "bg-[#10b981] text-white"
                            : "bg-[#7DDA58] text-white"
                        : "bg-[#EAF7F1] text-[#7DDA58]"
                    }`}
                  >
                    {milestone.year}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold text-[#172B3A] sm:text-xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {milestone.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function UnusedOldTimelineSection() {
  return (
    <section className="relative bg-white px-4 pb-12 pt-4 text-[#172B3A] sm:px-6 sm:pt-6 md:px-8 md:py-16">

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center md:mb-16"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
            Our{" "}
            <span className="text-[#7DDA58]">Journey</span>
          </h2>

          <p className="text-sm font-medium text-slate-600 sm:text-base md:text-lg">
            A Legacy of Innovation and Trust
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-6xl">

          {/* Center Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            style={{ transformOrigin: "top" }}
            className="absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#7DDA58] via-emerald-300 to-[#7DDA58] opacity-40 md:block"
          />

          {milestones.map((milestone, index) => {
            const isRight = index % 2 === 0;

            return (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                className={`relative mb-14 flex flex-col items-center last:mb-0 md:mb-16 md:flex-row ${
                  isRight ? "md:flex-row-reverse" : ""
                }`}
              >

                {/* Timeline Marker */}
                <div className="absolute left-[18px] top-8 z-30 -translate-y-1/2 md:left-1/2 md:top-1/2 md:-translate-x-1/2">

                  <span className="absolute -inset-2 animate-ping rounded-full bg-[#7DDA58]/10" />

                  <div className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#7DDA58]/40 bg-white shadow-[0_0_15px_rgba(7,135,101,0.15)]">
                    <div className="h-3 w-3 rounded-full bg-[#7DDA58]" />
                  </div>
                </div>

                {/* Connecting Line */}
                <div
                  className={`absolute top-1/2 z-10 hidden h-12 w-[calc(50%-5rem)] -translate-y-1/2 md:block ${
                    isRight ? "left-1/2" : "right-1/2 scale-x-[-1]"
                  }`}
                >
                  <svg
                    viewBox="0 0 100 48"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M 0 24 C 20 24, 20 4, 40 4 S 60 44, 80 24 S 90 4, 100 24"
                      fill="none"
                      stroke="#7DDA58"
                      strokeOpacity="0.2"
                      strokeWidth="1.5"
                    />

                    <motion.path
                      d="M 0 24 C 20 24, 20 4, 40 4 S 60 44, 80 24 S 90 4, 100 24"
                      fill="none"
                      stroke="#7DDA58"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        delay: index * 0.15,
                      }}
                    />
                  </svg>
                </div>

                {/* Mobile Line */}
                <div className="pointer-events-none absolute bottom-[-55px] left-[30px] top-12 w-[2px] bg-gradient-to-b from-[#7DDA58]/60 to-[#7DDA58]/10 md:hidden" />

                {/* Timeline Card */}
                <div
                  className={`relative z-20 w-full pl-14 md:w-1/2 md:pl-0 ${
                    isRight
                      ? "md:pl-20 md:pr-0 md:text-left"
                      : "md:pr-20 md:pl-0 md:text-right"
                  }`}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(23,43,58,0.05)] transition-all duration-500 hover:border-[#7DDA58]/40 hover:shadow-[0_15px_40px_rgba(7,135,101,0.10)] md:p-8"
                  >

                    {/* Top Accent */}
                    <div className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-[#7DDA58] via-emerald-300 to-transparent" />

                    <div className="relative z-10">

                      <div
                        className={`mb-4 flex items-center gap-3 ${
                          !isRight ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-2xl font-extrabold text-[#7DDA58] md:text-3xl">
                          {milestone.year}
                        </span>

                        <div className="h-px flex-1 bg-gradient-to-r from-[#7DDA58]/30 to-transparent" />
                      </div>

                      <h3 className="mb-4 text-lg font-bold text-[#172B3A] transition-colors duration-300 group-hover:text-[#7DDA58] md:text-xl">
                        {milestone.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600 md:text-base">
                        {milestone.description}
                      </p>

                      <div
                        className={`mt-6 flex items-center gap-2 ${
                          !isRight ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="h-2 w-2 rounded-full bg-[#7DDA58]" />

                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7DDA58]">
                          Milestone {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <div className="hidden w-1/2 md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// =====================================
// ABOUT HERO SECTION
// =====================================

function AboutHeroSection() {
  const features = [
    {
      icon: Radio,
      title: "Real-Time",
      subtitle: "Live Tracking",
    },
    {
      icon: ShieldCheck,
      title: "Reliable",
      subtitle: "Vehicle Security",
    },
    {
      icon: Zap,
      title: "Smart",
      subtitle: "GPS Technology",
    },
  ];

  const tags = [
    "GPS Technology",
    "IoT Solutions",
    "Fleet Management",
  ];

  return (
    <section className="relative overflow-x-clip bg-white px-4 pb-10 pt-0 text-[#172B3A] sm:px-6 sm:pt-0 md:px-8 lg:pb-20 lg:pt-12">

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main Two-Column Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="relative z-10 text-left"
          >
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-[#172B3A] sm:text-5xl lg:text-6xl">
              About{" "}
              <span className="text-[#7DDA58]">EnvoRobo</span>
            </h1>

            <p className="mt-3 text-lg font-semibold leading-snug text-[#7DDA58] sm:text-xl lg:text-[22px]">
              Driving Innovation Through Intelligent GPS Technology
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              <p>
                EnvoRobo, a flagship brand of Ayka Engitech Pvt Ltd, is India’s
                trusted name in GPS tracking solutions and IoT-based fleet
                management systems. Evolving from Ayka Engineering (est. 2021),
                we specialize in real-time vehicle tracking, asset monitoring,
                and smart mobility technologies built for India’s fast-growing
                logistics landscape.
              </p>

              <p>
                Our intelligent hardware and cloud-connected software deliver
                24/7 vehicle security, live diagnostics, instant tamper alerts,
                and remote immobilization—giving drivers and fleet operators
                complete peace of mind on every journey.
              </p>

              <p>
                With a deep commitment to innovation, reliability, and customer
                satisfaction, EnvoRobo empowers individuals and enterprises to
                enhance operational efficiency, reduce fuel costs, and build a
                safer, smarter mobility ecosystem.
              </p>
            </div>



            {/* Technology Tags */}
            <div className="mt-7 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#7DDA58]/15 bg-[#EAF7F1] px-3 py-2 text-xs font-semibold text-[#7DDA58]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative z-10 mx-auto w-full max-w-2xl"
          >

            {/* Image Container - Blended Naturally */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-3xl"
            >
              <Image
                src="/assets/Photo for About Section.png"
                alt="EnvoRobo GPS vehicle tracking and fleet management operations"
                width={1200}
                height={900}
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="h-[300px] w-full object-cover sm:h-[400px] lg:h-[480px]"
              />

              {/* Soft Edge Fade */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/70 via-transparent to-white/30" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/30" />
            </motion.div>

            {/* Floating Tracking Card */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-7 -left-2 z-20 w-[190px] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/40 sm:-left-8 sm:w-[220px]"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF7F1]">
                    <Navigation className="h-5 w-5 text-[#7DDA58]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-medium text-slate-500">
                      Tracking System
                    </p>

                    <p className="text-xs font-bold text-[#172B3A]">
                      GPS Connected
                    </p>
                  </div>
                </div>

                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-[10px] font-medium text-slate-500">
                  Location Status
                </span>

                <span className="flex items-center gap-1 text-[10px] font-bold text-[#7DDA58]">
                  <Activity className="h-3 w-3" />
                  Active
                </span>
              </div>
            </motion.div>

            {/* Floating GPS Icon */}
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [0, 5, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-2 top-16 hidden h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xl sm:flex"
            >
              <MapPin className="h-8 w-8 text-[#7DDA58]" />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-14 flex justify-center"
        >
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Explore Our Journey
            </span>

            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown className="h-4 w-4 text-[#7DDA58]" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =====================================
// ABOUT PAGE
// =====================================

export default function AboutPage() {
  const router = useRouter();

  // Calculate Header Height
  useEffect(() => {
    const selectors = [
      "#header",
      ".site-header",
      "#main-header",
      "header",
    ];

    const findHeader = (): HTMLElement | null => {
      for (const selector of selectors) {
        const element = document.querySelector(selector);

        if (element) {
          return element as HTMLElement;
        }
      }

      return null;
    };

    const setHeaderHeight = () => {
      const header = findHeader();

      const height = header
        ? header.getBoundingClientRect().height
        : 64;

      document.documentElement.style.setProperty(
        "--header-height",
        `${height}px`
      );
    };

    setHeaderHeight();

    window.addEventListener("resize", setHeaderHeight);
    window.addEventListener("orientationchange", setHeaderHeight);

    return () => {
      window.removeEventListener("resize", setHeaderHeight);
      window.removeEventListener("orientationchange", setHeaderHeight);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">

      <Header />

      {/* Header Space */}
      <div style={{ height: "var(--header-height, 64px)" }} />

      {/* ===================================== */}
      {/* ALL PAGE CONTENT - MOVE UP 80PX */}
      {/* ===================================== */}

      <main className="-mt-[128px] lg:-mt-[80px]">

        <AboutHeroSection />

        <TimelineSection />

        {/* MISSION & VISION */}
        <section className="bg-white px-4 py-14 sm:px-6 md:px-8 md:py-16">

          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(23,43,58,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7DDA58]/40 hover:shadow-lg sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7F1]">
                <Zap className="h-8 w-8 text-[#7DDA58]" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-[#172B3A] sm:text-3xl">
                Our{" "}
                <span className="text-[#7DDA58]">Mission</span>
              </h2>

              <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
                At Ayka Engitech Pvt Ltd, our mission is to empower businesses
                and individuals by delivering dependable, innovative, and
                accessible GPS tracking solutions tailored to the evolving needs
                of India. Drawing from our roots as Ayka Engineering (since
                2021) and our growth into a private limited company in 2024, we
                are dedicated to:
              </p>

              <ul className="mb-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600 sm:text-base marker:text-[#7DDA58]">
                <li>
                  Innovating GPS technologies to make fleet management, asset
                  security, and personal mobility smarter and safer.
                </li>

                <li>
                  Providing industry-leading accuracy, usability, and customer
                  support.
                </li>

                <li>
                  Enabling better decision-making for our clients through
                  real-time insight and data-driven tools.
                </li>

                <li>
                  Building trust through transparency, continued improvement,
                  and ethical business practices.
                </li>
              </ul>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_30px_rgba(23,43,58,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#7DDA58]/40 hover:shadow-lg sm:p-8"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7F1]">
                <MapPin className="h-8 w-8 text-[#7DDA58]" />
              </div>

              <h2 className="mb-5 text-2xl font-bold tracking-tight text-[#172B3A] sm:text-3xl">
                Our{" "}
                <span className="text-[#7DDA58]">Vision</span>
              </h2>

              <p className="mb-5 text-sm leading-8 text-slate-600 sm:text-base">
                At Ayka Engitech Pvt Ltd, our vision is to empower businesses
                and individuals with real-time location intelligence, enabling
                smarter, data-driven decisions for a safer and more efficient
                world.
              </p>

              <p className="mb-4 text-sm font-bold text-[#172B3A] sm:text-base">
                How a Vision Shapes a Company’s Path:
              </p>

              <ul className="mb-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-600 sm:text-base marker:text-[#7DDA58]">
                <li>
                  Strategic Inspiration: The vision inspires everyone to build
                  reliable, future-ready mobility technology.
                </li>

                <li>
                  Market Leadership: Pursuing this vision positions EnvoRobo at
                  the forefront of smart GPS tracking.
                </li>

                <li>
                  Sustainable Growth: A clear vision helps focus innovation on
                  long-term customer value.
                </li>

                <li>
                  Team Alignment: It fosters a unified culture dedicated to
                  engineering excellence.
                </li>

                <li>
                  Ethical Commitment: The vision embeds transparency, safety,
                  and trust into every product.
                </li>
              </ul>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
