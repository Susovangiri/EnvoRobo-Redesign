"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

import {
  Box,
  MapPin,
  ParkingCircle,
  Activity,
  Lock,
  Gauge,
  Fuel,
  Route,
  AlertCircle,
  CheckCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface FeatureDetailProps {
  onBack?: () => void;
}

const featuresDetail = [
  {
    icon: Box,
    number: "01",
    title: "3D Tracking",
    tagline: "Next-Level Real-Time Vision",
    description:
      "Experience a more detailed view of your vehicle with advanced 3D tracking. Monitor vehicle movements, understand routes, and view location information through an intuitive visual interface. Designed to make vehicle monitoring easier for individual owners and fleet managers.",
    benefits: [
      "Get a clearer visual understanding of vehicle location.",
      "Improve route visibility and fleet monitoring.",
      "Make vehicle tracking more intuitive and convenient.",
    ],
    image: "/feature/3D Tracking.webp",
    label: "Advanced Tracking",
  },
  {
    icon: MapPin,
    number: "02",
    title: "Geo-Fencing Alerts",
    tagline: "Smart Digital Boundaries",
    description:
      "Create virtual geographical boundaries around important locations such as your home, office, warehouse, or business premises. When a tracked vehicle enters or exits a configured area, the connected platform can generate notifications to help you stay informed about vehicle movements.",
    benefits: [
      "Receive alerts when vehicles enter or leave designated zones.",
      "Monitor vehicle movement around important locations.",
      "Improve fleet supervision and operational awareness.",
    ],
    image: "/feature/Geo-Fencing Alerts.webp",
    label: "Location Intelligence",
  },
  {
    icon: ParkingCircle,
    number: "03",
    title: "Parking Mode",
    tagline: "Protection Even When Parked",
    description:
      "Keep an eye on your vehicle even when it is not moving. Parking Mode helps monitor supported vehicle activity while parked. Depending on the installed device and connected platform, unusual movement or selected security events can trigger notifications.",
    benefits: [
      "Monitor supported vehicle activity while parked.",
      "Get notified about selected security events.",
      "Add another layer of vehicle security.",
    ],
    image: "/feature/Parking Mode.webp",
    label: "Vehicle Security",
  },
  {
    icon: Activity,
    number: "04",
    title: "Device Monitoring",
    tagline: "Stay Connected and Informed",
    description:
      "Monitor the operational status of your GPS tracking device through the connected platform. Device monitoring can help identify important conditions such as connectivity issues, low battery warnings, and device status changes when supported by the hardware.",
    benefits: [
      "Stay informed about GPS device status.",
      "Identify potential connectivity interruptions.",
      "Maintain more consistent tracking operations.",
    ],
    image: "/feature/Device Monitoring.webp",
    label: "Smart Monitoring",
  },
  {
    icon: Lock,
    number: "05",
    title: "Remote Lock",
    tagline: "Control Your Vehicle Remotely",
    description:
      "Take advantage of remote vehicle control through a connected application. Where supported by the installed GPS device and vehicle integration, authorized users can send remote immobilization commands to help restrict unauthorized vehicle use.",
    benefits: [
      "Access supported remote vehicle control features.",
      "Add an extra layer of protection against unauthorized use.",
      "Manage vehicle security through a connected platform.",
    ],
    image: "/feature/Remote Lock.webp",
    label: "Remote Control",
  },
  {
    icon: Gauge,
    number: "06",
    title: "Speed Monitoring",
    tagline: "Drive Smarter, Drive Safer",
    description:
      "Monitor vehicle speed through real-time tracking information. Configure speed thresholds and receive notifications when a vehicle exceeds the selected limit, where supported by the connected GPS platform. This feature helps individuals and fleet managers encourage safer driving habits.",
    benefits: [
      "Monitor vehicle speed in real time.",
      "Receive alerts for configured speed limits.",
      "Encourage safer and more responsible driving.",
    ],
    image: "/feature/Speed Monitoring.webp",
    label: "Driving Intelligence",
  },
  {
    icon: Fuel,
    number: "07",
    title: "Fuel Management",
    tagline: "Every Drop Matters",
    description:
      "Understand vehicle fuel usage with connected fuel monitoring solutions. When compatible sensors and vehicle integrations are available, the platform can help monitor fuel levels, identify unusual changes, and provide useful information for managing fuel consumption.",
    benefits: [
      "Monitor fuel level information through compatible devices.",
      "Identify unusual fuel-level changes.",
      "Improve fuel usage visibility and fleet management.",
    ],
    image: "/feature/Fuel Management.webp",
    label: "Fuel Intelligence",
  },
  {
    icon: Route,
    number: "08",
    title: "Journey History",
    tagline: "Every Journey, Clearly Recorded",
    description:
      "Access historical vehicle movement information through journey playback. Review recorded routes, travel distances, stops, and journey details to better understand daily vehicle activity. It is a useful tool for both personal vehicle monitoring and professional fleet operations.",
    benefits: [
      "Review previously recorded vehicle journeys.",
      "Understand travel distances and stopping patterns.",
      "Improve route planning and fleet transparency.",
    ],
    image: "/feature/Journey History.webp",
    label: "Journey Analytics",
  },
  {
    icon: AlertCircle,
    number: "09",
    title: "SOS Alerts",
    tagline: "Your Digital Emergency Support",
    description:
      "Enhance driver safety with emergency alert functionality. When supported by the device and connected platform, an SOS alert can share important location information with designated contacts or monitoring teams. This helps communicate emergency situations and supports faster assistance.",
    benefits: [
      "Send emergency notifications through supported SOS functionality.",
      "Share important vehicle location information.",
      "Help designated contacts or monitoring teams respond to emergencies.",
    ],
    image: "/feature/Sos.webp",
    label: "Emergency Assistance",
  },
];

export default function FeaturesDetailPage(_props: FeatureDetailProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const stickyBoxRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    const handleMobileScroll = () => {
      if (window.innerWidth >= 1024) return;
      const boxBottom =
        stickyBoxRef.current?.getBoundingClientRect().bottom ?? 360;
      const triggerY = boxBottom + 40;
      let currentIdx = 0;
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentIdx = idx;
        }
      });
      setActiveIndex(currentIdx);
    };

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (window.innerWidth >= 1024 && entry.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 },
      );
      observer.observe(el);
      observers.push(observer);
    });

    window.addEventListener("scroll", handleMobileScroll, { passive: true });
    handleMobileScroll();

    return () => {
      observers.forEach((obs) => obs.disconnect());
      window.removeEventListener("scroll", handleMobileScroll);
    };
  }, []);

  const timelineFeature = featuresDetail[activeIndex] ?? featuresDetail[0];
  const stepNumber = String(activeIndex + 1).padStart(2, "0");
  const totalSteps = String(featuresDetail.length).padStart(2, "0");
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const activeFeature = featuresDetail[activeFeatureIndex];
  useEffect(() => {
    let frame = 0;

    try {
      const target = sessionStorage.getItem("featuresTarget");

      if (target) {
        frame = requestAnimationFrame(() => {
          const element = document.getElementById(target);

          if (element) {
            element.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
          }

          sessionStorage.removeItem("featuresTarget");
        });
      }
    } catch {
      // Storage unavailable
    }

    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#172B3A]">
      {/* HEADER */}
      <Header />

      <main>
        {/* ANCHOR TARGETS */}
        <div id="fleet" className="scroll-mt-28" />
        <div id="b2b" className="scroll-mt-28" />

        {/* HERO SECTION */}
        <section
          className="
            relative
            -mt-[var(--header-height,76px)]
            flex
            min-h-[560px]
            items-start
            overflow-hidden
            bg-[#FCFCF7]
            pt-4
            sm:min-h-[620px]
            sm:pt-6
            lg:min-h-[780px]
            lg:items-center
            lg:pt-0
          "
        >
          {/* HERO BACKGROUND IMAGE */}
          <div className="absolute inset-0">
            <Image
              src="/assets/Feature Section hero.png"
              alt="EnvoRobo Advanced GPS Features"
              fill
              priority
              quality={85}
              sizes="100vw"
              className="object-cover object-[65%_center] lg:object-right"
            />

            {/* LEFT WHITE OVERLAY */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-r
                from-[#FCFCF7]
                via-[#FCFCF7]/95
                via-35%
                to-[#FCFCF7]/5
                lg:via-50%
              "
            />

            {/* SOFT TOP AND BOTTOM BLENDING */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10" />
          </div>

          {/* HERO CONTENT */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-12 pt-2 sm:px-10 sm:pb-16 sm:pt-4 lg:px-16 lg:py-20 xl:px-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="max-w-[650px]"
            >
              <h1
                className="
                  text-4xl
                  font-extrabold
                  leading-[1.12]
                  tracking-tight
                  text-[#172B3A]
                  sm:text-5xl
                  md:text-6xl
                  lg:text-[68px]
                "
              >
                Advanced GPS
                <span className="block text-[#7DDA58]">Features</span>
              </h1>

              <p className="mt-7 max-w-[590px] text-base leading-8 text-slate-600 sm:text-lg">
                Discover intelligent GPS tracking technology designed to keep
                your vehicles connected, protected, and under control.
                Experience smarter mobility with powerful features built for
                modern journeys.
              </p>

              {/* FEATURE HIGHLIGHTS */}
              <div className="mt-9 flex flex-wrap gap-3">
                <div className="flex items-center gap-2.5 rounded-full border border-[#7DDA58]/15 bg-white/95 px-4 py-3 shadow-sm">
                  <ShieldCheck className="h-5 w-5 text-[#7DDA58]" />
                  <span className="text-sm font-semibold text-[#172B3A]">
                    Smart Security
                  </span>
                </div>

                <div className="flex items-center gap-2.5 rounded-full border border-[#7DDA58]/15 bg-white/95 px-4 py-3 shadow-sm">
                  <MapPin className="h-5 w-5 text-[#7DDA58]" />
                  <span className="text-sm font-semibold text-[#172B3A]">
                    Real-Time Tracking
                  </span>
                </div>

                <div className="flex items-center gap-2.5 rounded-full border border-[#7DDA58]/15 bg-white/95 px-4 py-3 shadow-sm">
                  <Zap className="h-5 w-5 text-[#7DDA58]" />
                  <span className="text-sm font-semibold text-[#172B3A]">
                    Smart Monitoring
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES INTRODUCTION */}
        <section className="bg-[#F7FBF9] px-6 py-16 sm:px-10 md:py-20 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#7DDA58]">
                  Explore Our Technology
                </p>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#172B3A] sm:text-4xl">
                  Powerful Features.
                  <span className="text-[#7DDA58]"> Smarter Journeys.</span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                  Explore the technologies that make vehicle tracking more
                  intelligent, convenient, and secure.
                </p>
              </div>

              <div className="flex w-fit items-center gap-3 rounded-full border border-[#7DDA58]/15 bg-white px-5 py-3">
                <span className="text-sm font-bold text-[#7DDA58]">
                  01 — 09
                </span>
                <span className="text-xs text-slate-500">GPS Features</span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURE DETAILS */}
        <section className="bg-white px-6 pb-20 pt-10 sm:px-10 md:pb-28 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
              {/* LEFT STICKY IMAGE BOX */}
              <div
                ref={stickyBoxRef}
                className="sticky top-[76px] z-20 bg-white pt-2 pb-3 lg:top-[calc(50vh-180px)] lg:bg-transparent lg:py-0 lg:self-start"
              >
                <div className="relative aspect-[5/4] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-[0_20px_50px_rgba(15,23,42,0.1)]">
                  {featuresDetail.map((feature, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <div
                        key={feature.number}
                        className={`absolute inset-0 h-full w-full transition-all duration-300 ease-out ${
                          isActive
                            ? "z-10 opacity-100 scale-100"
                            : "pointer-events-none z-0 opacity-0 scale-[1.02]"
                        }`}
                      >
                        <Image
                          src={feature.image}
                          alt={`${feature.title} - EnvoRobo GPS`}
                          fill
                          priority
                          loading="eager"
                          quality={80}
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                      </div>
                    );
                  })}

                  {/* STEP COUNTER BADGE */}
                  <div className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/60 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                    <span className="text-sm text-emerald-300">
                      {stepNumber}
                    </span>
                    <span className="text-white/60">/ {totalSteps}</span>
                  </div>
                </div>
              </div>

              {/* RIGHT SCROLLABLE TIMELINE */}
              <div
                ref={timelineRef}
                className="relative border-l-2 border-slate-200 pl-7 sm:pl-10"
              >
                <motion.div
                  style={{ scaleY }}
                  className="pointer-events-none absolute -left-[2px] top-0 bottom-0 w-[2px] origin-top bg-[#7DDA58]"
                />
                <div className="space-y-20 py-12 sm:space-y-28 sm:py-20">
                  {featuresDetail.map((feature, index) => {
                    const IconComponent = feature.icon;
                    const isActive = index === activeIndex;

                    return (
                      <article
                        key={feature.number}
                        id={`feature-${feature.number}`}
                        ref={(el) => {
                          stepRefs.current[index] = el;
                        }}
                        onClick={() => setActiveIndex(index)}
                        className={`relative scroll-mt-40 cursor-pointer transition-opacity duration-300 ${
                          isActive
                            ? "opacity-100"
                            : "opacity-45 hover:opacity-80"
                        }`}
                      >
                        {/* TIMELINE DOT */}
                        <span
                          className={`absolute -left-[35px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full transition-all duration-300 sm:-left-[47px] ${
                            isActive
                              ? "bg-[#7DDA58] ring-4 ring-[#7DDA58]/20"
                              : "bg-slate-300"
                          }`}
                        />

                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#EAF7F1] px-3 py-1 text-xs font-bold text-[#7DDA58]">
                          <IconComponent className="h-3.5 w-3.5" />
                          STEP {feature.number} · {feature.tagline}
                        </div>

                        <h3 className="text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-3xl">
                          {feature.title}
                        </h3>

                        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                          {feature.description}
                        </p>

                        <ul className="mt-5 space-y-2.5">
                          {feature.benefits.map((benefit, bIdx) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-sm font-medium text-[#172B3A]"
                            >
                              <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#7DDA58]" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
