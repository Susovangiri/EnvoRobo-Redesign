"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  Car,
  Truck,
  Package,
  Construction,
  Bus,
  Tractor,
  MapPin,
  Thermometer,
  Bike,
  KeyRound,
  Users2,
  CheckCircle,
  CarFront,
  ArrowUpRight,
  Clock3,
  X,
  ChevronRight,
  Navigation,
  Signal,
  ShieldCheck,
  Activity,
  Route,
  LocateFixed,
  Gauge,
} from "lucide-react";

import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SupportModal from "@/components/SupportModal";

// ==================================================
// SOLUTIONS DATA
// ==================================================

const solutions = [
  {
    icon: Car,
    number: "01",
    title: "Personal Vehicle Tracking",
    description:
      "Keep your family safe with real-time location tracking, anti-theft alerts, and journey history for personal cars.",
    image: "/solution/Personal Vehicle Tracking.webp",
    features: [
      "Real-time location tracking",
      "Geofence alerts for unauthorized movement",
      "Speed monitoring and alerts",
      "Emergency SOS button",
      "Journey history and reports",
    ],
  },
  {
    icon: Truck,
    number: "02",
    title: "Fleet Management",
    description:
      "Optimize your commercial fleet operations with comprehensive tracking, fuel monitoring, and driver behavior analysis.",
    image: "/solution/Fleet Management.webp",
    features: [
      "Multi-vehicle dashboard",
      "Fuel consumption monitoring",
      "Route optimization",
      "Driver behavior analytics",
      "Maintenance scheduling alerts",
    ],
  },
  {
    icon: Package,
    number: "03",
    title: "Logistics & Supply Chain",
    description:
      "Enhance delivery efficiency with live shipment tracking, ETAs, and proof of delivery documentation.",
    image: "/solution/Logistics & Supply Chain.webp",
    features: [
      "Live shipment tracking",
      "Accurate ETA predictions",
      "Route deviation alerts",
      "Digital proof of delivery",
      "Customer tracking portal",
    ],
  },
  {
    icon: Construction,
    number: "04",
    title: "Construction Equipment",
    description:
      "Protect valuable construction assets with precise location tracking, usage monitoring, and theft prevention.",
    image: "/solution/Construction Equipment.webp",
    features: [
      "Equipment location tracking",
      "Usage hours monitoring",
      "Geofence security alerts",
      "Battery and fuel monitoring",
      "Idle time tracking",
    ],
  },
  {
    icon: Bus,
    number: "05",
    title: "School Bus Tracking",
    description:
      "Ensure student safety with real-time bus tracking, route adherence, and parent notification systems.",
    image: "/solution/School Bus Tracking.webp",
    features: [
      "Live bus location for parents",
      "Route adherence monitoring",
      "Student pickup/drop alerts",
      "Speed limit compliance",
      "Emergency notifications",
    ],
  },
  {
    icon: CarFront,
    number: "06",
    title: "Taxi & Ride-Sharing",
    description:
      "Improve passenger safety and driver efficiency with real-time tracking, trip monitoring, and emergency features.",
    image: "/solution/Taxi & Ride-Sharing.webp",
    features: [
      "Real-time ride tracking",
      "Driver performance metrics",
      "Passenger safety features",
      "Trip history and billing",
      "Emergency panic button",
    ],
  },
  {
    icon: Tractor,
    number: "07",
    title: "Agriculture & Farming",
    description:
      "Monitor farm equipment, optimize field operations, and track harvest transportation with precision GPS.",
    image: "/solution/Agriculture & Farming.webp",
    features: [
      "Tractor and equipment tracking",
      "Field coverage monitoring",
      "Fuel consumption analysis",
      "Harvest logistics tracking",
      "Equipment utilization reports",
    ],
  },
  {
    icon: Bike,
    number: "08",
    title: "Two-Wheeler Tracking",
    description:
      "Protect motorcycles and scooters with compact GPS trackers featuring anti-theft alerts and recovery support.",
    image: "/solution/Two-Wheeler Tracking.webp",
    features: [
      "Compact GPS device",
      "Theft detection alerts",
      "Remote engine immobilization",
      "Battery backup tracking",
      "Recovery assistance",
    ],
  },
  {
    icon: Thermometer,
    number: "09",
    title: "Cold Chain Monitoring",
    description:
      "Maintain temperature-sensitive cargo integrity with GPS tracking and real-time temperature monitoring.",
    image: "/solution/Cold Chain Monitoring.webp",
    features: [
      "Temperature monitoring",
      "Real-time location tracking",
      "Temperature breach alerts",
      "Humidity sensors (optional)",
      "Compliance documentation",
    ],
  },
  {
    icon: Users2,
    number: "10",
    title: "Public Transportation",
    description:
      "Enhance public transit with real-time bus tracking, route management, and passenger information systems.",
    image: "/solution/Public Transportation.webp",
    features: [
      "Real-time bus arrival info",
      "Route optimization",
      "Passenger count integration",
      "Schedule adherence monitoring",
      "Public display integration",
    ],
  },
  {
    icon: KeyRound,
    number: "11",
    title: "Rental Vehicle Management",
    description:
      "Streamline rental operations with mileage tracking, vehicle location monitoring, and usage analytics.",
    image: "/solution/Rental Vehicle Management.webp",
    features: [
      "Real-time vehicle location",
      "Mileage tracking",
      "Geofence boundary alerts",
      "Usage time monitoring",
      "Automated billing integration",
    ],
  },
  {
    icon: MapPin,
    number: "12",
    title: "Asset & Container Tracking",
    description:
      "Track valuable assets, shipping containers, and cargo worldwide with global GPS coverage.",
    image: "/solution/Asset & Container Tracking.webp",
    features: [
      "Global asset tracking",
      "Long battery life devices",
      "Shipping container monitoring",
      "Movement detection alerts",
      "International coverage",
    ],
  },
];

type Solution = (typeof solutions)[number];

// ==================================================
// ANIMATION
// ==================================================

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

// ==================================================
// GPS DASHBOARD VISUAL
// ==================================================

function GPSDashboardVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-[#7DDA58]/10 blur-[85px]" />

      {/* Dashboard */}
      <div className="relative z-10 overflow-hidden rounded-[24px] border border-white/10 bg-[#111c2e] p-3 shadow-2xl shadow-slate-900/20 sm:rounded-[28px] sm:p-4">
        {/* Dashboard Header */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 sm:pb-4">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7DDA58]/15 text-[#39c99a] sm:h-10 sm:w-10">
              <Navigation className="h-5 w-5" />
            </div>

            <div>
              <p className="text-xs font-bold text-white sm:text-sm">
                Live GPS Tracking
              </p>

              <p className="mt-0.5 text-[9px] text-slate-400 sm:text-[10px]">
                EnvoRobo Smart Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1.5 sm:px-3">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

            <span className="text-[9px] font-semibold text-emerald-400 sm:text-[10px]">
              LIVE
            </span>
          </div>
        </div>

        {/* GPS Map */}
        <div className="relative mt-3 h-[205px] overflow-hidden rounded-xl border border-white/10 bg-[#17283a] sm:mt-4 sm:h-[250px] lg:h-[270px]">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.2) 1px, transparent 1px)",
              backgroundSize: "35px 35px",
            }}
          />

          <svg
            viewBox="0 0 500 300"
            className="absolute inset-0 h-full w-full"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path
              d="M-30 70 L100 110 L180 70 L280 120 L400 75 L540 115"
              stroke="#475569"
              strokeWidth="15"
              fill="none"
              opacity="0.65"
            />

            <path
              d="M-20 240 L90 190 L180 230 L300 175 L390 210 L530 160"
              stroke="#475569"
              strokeWidth="13"
              fill="none"
              opacity="0.65"
            />

            <path
              d="M90 -20 L130 70 L110 160 L180 300"
              stroke="#475569"
              strokeWidth="11"
              fill="none"
              opacity="0.6"
            />

            <path
              d="M350 -20 L320 80 L370 150 L330 230 L380 320"
              stroke="#475569"
              strokeWidth="11"
              fill="none"
              opacity="0.6"
            />

            <path
              d="M90 210 C130 180 145 115 210 125 S300 205 355 155 S410 90 435 65"
              stroke="#34d399"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="9 8"
              fill="none"
            />

            <path
              d="M90 210 C130 180 145 115 210 125 S300 205 355 155 S410 90 435 65"
              stroke="#34d399"
              strokeWidth="12"
              strokeLinecap="round"
              fill="none"
              opacity="0.12"
            />
          </svg>

          <span className="absolute left-[8%] top-[16%] text-[8px] font-medium tracking-wide text-slate-400 sm:text-[9px]">
            CITY CENTER
          </span>

          <span className="absolute right-[9%] top-[27%] text-[8px] font-medium tracking-wide text-slate-400 sm:text-[9px]">
            HIGHWAY
          </span>

          <span className="absolute bottom-[17%] left-[38%] text-[8px] font-medium tracking-wide text-slate-400 sm:text-[9px]">
            MAIN ROAD
          </span>

          {/* Starting Point */}
          <div className="absolute bottom-[19%] left-[15%] flex flex-col items-center">
            <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-400/30 sm:h-8 sm:w-8">
              <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>

            <span className="mt-1 rounded bg-slate-950/80 px-2 py-1 text-[8px] font-semibold text-white sm:text-[9px]">
              Start Point
            </span>
          </div>

          {/* Destination */}
          <div className="absolute right-[10%] top-[13%] flex flex-col items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-yellow-400 text-slate-950 shadow-lg shadow-yellow-400/30 sm:h-9 sm:w-9">
              <MapPin className="h-4 w-4" />
            </div>

            <span className="mt-1 rounded bg-slate-950/80 px-2 py-1 text-[8px] font-semibold text-white">
              Destination
            </span>
          </div>

          {/* Vehicle */}
          <div className="absolute left-[55%] top-[45%] flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-300/50 bg-[#7DDA58] text-white shadow-xl shadow-emerald-400/30 sm:h-11 sm:w-11">
            <CarFront className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>

          {/* GPS Active */}
          <div className="absolute right-2 top-2 flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-950/80 px-2 py-1.5 backdrop-blur-md sm:right-3 sm:top-3 sm:gap-2 sm:px-3 sm:py-2">
            <LocateFixed className="h-3 w-3 text-emerald-400 sm:h-3.5 sm:w-3.5" />

            <span className="text-[8px] font-semibold text-white sm:text-[9px]">
              GPS ACTIVE
            </span>
          </div>

          {/* Current Location */}
          <div className="absolute bottom-2 left-2 rounded-lg border border-white/10 bg-slate-950/80 px-2 py-1.5 backdrop-blur-md sm:bottom-3 sm:left-3 sm:px-3 sm:py-2">
            <p className="text-[8px] text-slate-400 sm:text-[9px]">
              Current Location
            </p>

            <p className="mt-0.5 text-[9px] font-semibold text-white sm:text-[10px]">
              Vehicle is on the route
            </p>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Gauge className="h-3.5 w-3.5" />

              <span className="text-[9px] font-medium text-slate-400">
                Speed
              </span>
            </div>

            <p className="mt-2 text-base font-bold text-white sm:text-lg">
              42{" "}
              <span className="text-[9px] font-medium text-slate-400">
                km/h
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <Signal className="h-3.5 w-3.5" />

              <span className="text-[9px] font-medium text-slate-400">
                Signal
              </span>
            </div>

            <p className="mt-2 text-base font-bold text-white sm:text-lg">
              Strong
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.035] p-2.5 sm:p-3">
            <div className="flex items-center gap-1.5 text-yellow-400">
              <ShieldCheck className="h-3.5 w-3.5" />

              <span className="text-[9px] font-medium text-slate-400">
                Security
              </span>
            </div>

            <p className="mt-2 text-base font-bold text-white sm:text-lg">
              Secure
            </p>
          </div>
        </div>
      </div>

      {/* Floating Status Card */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-4 left-0 z-20 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#172338] p-2.5 shadow-2xl sm:-bottom-5 sm:-left-5 sm:gap-3 sm:p-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 sm:h-10 sm:w-10">
          <Activity className="h-5 w-5" />
        </div>

        <div>
          <p className="text-[9px] font-medium text-slate-400 sm:text-[10px]">
            Tracking Status
          </p>

          <p className="mt-0.5 text-[10px] font-bold text-white sm:text-xs">
            Vehicle Connected
          </p>
        </div>

        <span className="ml-1 h-2 w-2 rounded-full bg-emerald-400" />
      </motion.div>

      {/* Floating Route Card */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-1 -top-4 z-20 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-[#172338] px-3 py-2.5 shadow-xl sm:-right-4 sm:-top-5"
      >
        <Route className="h-4 w-4 text-emerald-400" />

        <span className="text-[9px] font-semibold text-white sm:text-[10px]">
          Smart Route Tracking
        </span>
      </motion.div>
    </div>
  );
}

// ==================================================
// HERO SECTION
// ==================================================

function HeroSection({
  onSelectSolution,
}: {
  onSelectSolution: (index: number) => void;
}) {
  return (
    <section className="relative isolate -mt-[56px] overflow-hidden bg-white px-4 pb-12 pt-3 sm:px-6 sm:pb-14 sm:pt-4 lg:mt-0 lg:min-h-[calc(100svh-64px)] lg:px-8 lg:pb-10 lg:pt-16 xl:pt-20">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#7DDA58]/[0.07] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-[120px]" />

      {/* Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(#7DDA58 1px, transparent 1px), linear-gradient(90deg, #7DDA58 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl -translate-y-4 items-center gap-10 sm:-translate-y-5 sm:gap-12 lg:-translate-y-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 xl:gap-14">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left"
        >
          <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[#172B3A] sm:text-5xl md:text-6xl xl:text-[64px]">
            GPS Tracking

            <span className="mt-2 block bg-gradient-to-r from-[#7DDA58] via-emerald-600 to-[#172B3A] bg-clip-text text-transparent">
              Solutions
            </span>

            <span className="mt-3 block text-3xl font-semibold text-[#172B3A] sm:text-4xl md:text-5xl xl:text-[48px]">
              For Every Journey.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8 lg:mx-0">
            Discover how EnvoRobo GPS tracking technology powers diverse
            industries with real-time monitoring, enhanced security, and
            operational excellence.
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:mt-8 lg:justify-start">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById("solutions");
                if (!el) return;
                const headerHeight =
                  document.querySelector("header")?.getBoundingClientRect()
                    .height ?? 76;
                const top =
                  el.getBoundingClientRect().top +
                  window.scrollY -
                  headerHeight;
                window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
              }}
              className="group inline-flex items-center gap-3 rounded-xl bg-[#7DDA58] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7DDA58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#066e53] hover:shadow-xl"
            >
              Explore Solutions

              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <a
              href="#industry-stats"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#172B3A] shadow-sm transition-all duration-300 hover:border-[#7DDA58]/40 hover:bg-[#EAF7F1]"
            >
              <Activity className="h-4 w-4 text-[#7DDA58]" />

              Our Network
            </a>
          </div>

          {/* Trust Points */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:mt-8 lg:justify-start xl:gap-x-6">
            {[
              "Real-time Tracking",
              "Smart Security",
              "24/7 Monitoring",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 sm:text-xs"
              >
                <CheckCircle className="h-4 w-4 shrink-0 text-[#7DDA58]" />

                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT DASHBOARD */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-[600px] px-4 py-3 sm:px-6 sm:py-4 lg:px-3 lg:py-5"
        >
          <GPSDashboardVisual />
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#7DDA58]/30 to-transparent" />
    </section>
  );
}

// ==================================================
// SELECTED SOLUTION DETAILS
// ==================================================

function SelectedSolutionView({
  solution,
  selectedIndex,
  onBack,
  onSelect,
}: {
  solution: Solution;
  selectedIndex: number;
  onBack: () => void;
  onSelect: (index: number) => void;
}) {
  const SelectedIcon = solution.icon;
  const currentIndex = solutions.findIndex((s) => s.number === solution.number);
  const prevIndex =
    currentIndex >= 0
      ? (currentIndex - 1 + solutions.length) % solutions.length
      : 0;
  const nextIndex =
    currentIndex >= 0 ? (currentIndex + 1) % solutions.length : 1;

  return (
    <div className="relative mx-auto w-full max-w-6xl">
      <button
        type="button"
        onClick={() => onSelect(prevIndex)}
        aria-label="Previous solution"
        className="absolute -left-3 top-[42%] z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] shadow-md transition-all hover:bg-[#7DDA58] hover:text-white sm:-left-5 lg:-left-14 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5 rotate-180" />
      </button>

      <button
        type="button"
        onClick={() => onSelect(nextIndex)}
        aria-label="Next solution"
        className="absolute -right-3 top-[42%] z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] shadow-md transition-all hover:bg-[#7DDA58] hover:text-white sm:-right-5 lg:-right-14 sm:h-11 sm:w-11"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Details Card */}
      <div className="grid overflow-hidden rounded-2xl border border-[#7DDA58]/25 bg-gradient-to-br from-[#EAF7F1]/80 via-white to-[#EAF7F1]/50 shadow-xl shadow-[#7DDA58]/10 lg:grid-cols-[0.95fr_1.05fr] lg:rounded-3xl">
        {/* IMAGE */}
        <div className="relative h-[240px] overflow-hidden bg-[#F8FBFA] sm:h-[330px] lg:h-full lg:min-h-[450px]">
          {solutions.map((s) => (
            <ImageWithFallback
              key={s.number}
              src={s.image}
              alt={s.title}
              className={`absolute inset-0 h-full w-full object-contain p-2 ${
                s.number === solution.number
                  ? "opacity-100 z-10"
                  : "opacity-0 pointer-events-none z-0"
              }`}
            />
          ))}

          <div className="absolute inset-0 bg-gradient-to-t from-[#172B3A]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#172B3A]/20" />

          <div className="absolute left-5 top-5 rounded-xl border border-white/30 bg-black/50 px-4 py-2.5 backdrop-blur-xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
              Solution
            </span>

            <p className="mt-0.5 text-xl font-bold text-white">
              {solution.number}
            </p>
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-[#172B3A]/85 p-3 backdrop-blur-xl">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#7DDA58] text-white">
                <SelectedIcon className="h-5 w-5" />
              </div>

              <div>
                <p className="text-[10px] text-slate-300 sm:text-[11px]">
                  EnvoRobo GPS Technology
                </p>

                <p className="mt-0.5 text-xs font-bold text-white sm:text-sm">
                  Smart Tracking Solutions
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8 xl:p-10">
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#7DDA58]/15 bg-[#EAF7F1] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7DDA58]" />

            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#7DDA58] sm:text-[10px]">
              EnvoRobo Solutions
            </span>
          </div>

          <h3 className="text-2xl font-bold leading-tight text-[#172B3A] sm:text-3xl">
            {solution.title}
          </h3>

          <p className="mt-4 text-sm font-medium leading-7 text-slate-600 sm:text-base">
            {solution.description}
          </p>

          {/* Features */}
          <div className="mt-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-[#7DDA58]/40 to-transparent" />

              <h4 className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.2em] text-[#7DDA58] sm:text-[11px]">
                Key Features
              </h4>
            </div>

            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {solution.features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.1 + index * 0.05,
                  }}
                  className="flex items-start gap-2.5 text-xs font-medium leading-6 text-slate-700 sm:text-sm"
                >
                  <CheckCircle className="mt-1 h-4 w-4 shrink-0 text-[#7DDA58]" />

                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  EnvoRobo
                </p>

                <p className="mt-1 text-sm font-bold text-[#172B3A]">
                  Every Move Matters.
                </p>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7DDA58] text-white shadow-lg shadow-[#7DDA58]/20">
                <ArrowUpRight className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* OTHER SOLUTIONS */}
      <div className="mt-8">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#172B3A] sm:text-sm">
            Explore Other Solutions
          </h4>

          <div className="flex items-center gap-3">
            <span className="text-[10px] font-medium text-slate-500 sm:text-xs">
              {solutions.length - 1} More Solutions
            </span>
            <button
              type="button"
              onClick={onBack}
              aria-label="Close selected solution"
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {solutions.map((item, index) => (
            <button
              type="button"
              key={item.number}
              onClick={() => onSelect(index)}
              aria-label={`View ${item.title}`}
              aria-pressed={selectedIndex === index}
              className={`group relative cursor-pointer overflow-hidden rounded-lg border transition-all ${
                selectedIndex === index
                  ? "border-[#7DDA58] ring-2 ring-[#7DDA58]/20"
                  : "border-slate-200 hover:border-[#7DDA58]/50"
              }`}
            >
              <div className="relative aspect-square overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/10" />

                <span className="absolute bottom-1.5 left-1.5 text-[10px] font-bold text-white">
                  {item.number}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================================================
// SOLUTIONS GALLERY
// ==================================================

function SolutionsGallery({
  selectedSolution,
  setSelectedSolution,
}: {
  selectedSolution: number | null;
  setSelectedSolution: (index: number | null) => void;
}) {
  return (
    <section
      id="solutions"
      className="relative scroll-mt-20 overflow-hidden bg-[#F8FBFA] px-4 pt-4 pb-6 sm:px-6 sm:pt-6 sm:pb-8 md:px-10 lg:pt-8 lg:pb-10"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#7DDA58]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-emerald-200/30 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
          {selectedSolution === null ? (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.4 }}
            >
              {/* Heading */}
              <div className="mb-10 text-center">
                <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
                  Explore Our{" "}
                  <span className="text-[#7DDA58]">Solutions</span>
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-7 text-slate-600 sm:text-base">
                  Discover intelligent GPS tracking solutions designed to
                  support different industries, businesses, and everyday
                  journeys.
                </p>
              </div>

              {/* Category Header */}
              <div className="mb-7 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#172B3A] sm:text-sm">
                    Explore Categories
                  </p>

                  <p className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">
                    12 intelligent tracking solutions
                  </p>
                </div>

                <span className="rounded-full border border-[#7DDA58]/15 bg-[#EAF7F1] px-3 py-2 text-[10px] font-bold text-[#7DDA58] sm:px-4 sm:text-xs">
                  01 — 12
                </span>
              </div>

              {/* Responsive Bento Grid Cards */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {solutions.map((solution, index) => {
                  const isWide = index === 0 || index === 5 || index === 9;
                  const isTall = index === 1 || index === 7;
                  const isGreen = index === 3 || index === 8;

                  return (
                    <div
                      key={solution.number}
                      className={`group flex flex-col justify-between overflow-hidden rounded-3xl border p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7 ${
                        isWide ? "md:col-span-2 md:flex-row md:items-center md:gap-7" : ""
                      } ${isTall ? "md:row-span-2" : ""} ${
                        isGreen
                          ? "border-[#7DDA58] bg-gradient-to-br from-[#7DDA58] to-emerald-600 text-white"
                          : isWide
                          ? "border-[#7DDA58]/20 bg-[#EAF7F1]/75 text-[#172B3A]"
                          : "border-slate-200/80 bg-white text-[#172B3A]"
                      }`}
                    >
                      <div className={isWide ? "flex-1" : "mb-5"}>
                        <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                          {solution.title}
                        </h3>

                        <p
                          className={`mt-2 text-xs leading-relaxed sm:text-sm ${
                            isGreen ? "text-emerald-50" : "text-slate-600"
                          }`}
                        >
                          {solution.description}
                        </p>

                        <ul className="mt-4 space-y-1.5">
                          {solution.features.slice(0, 3).map((feat, fIdx) => (
                            <li
                              key={fIdx}
                              className={`flex items-start gap-2 text-xs font-medium ${
                                isGreen ? "text-white/95" : "text-[#172B3A]"
                              }`}
                            >
                              <CheckCircle
                                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                  isGreen ? "text-emerald-200" : "text-[#7DDA58]"
                                }`}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div
                        className={`relative overflow-hidden rounded-2xl bg-slate-100 ${
                          isWide
                            ? "mt-5 aspect-[4/3] w-full md:mt-0 md:w-[44%]"
                            : isTall
                            ? "mt-auto aspect-[3/4] w-full"
                            : "mt-auto aspect-[16/10] w-full"
                        }`}
                      >
                        <ImageWithFallback
                          src={solution.image}
                          alt={solution.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <SelectedSolutionView
              key={`solution-${selectedSolution}`}
              solution={solutions[selectedSolution] ?? solutions[0]}
              selectedIndex={selectedSolution}
              onBack={() => setSelectedSolution(null)}
              onSelect={(index) => setSelectedSolution(index)}
            />
          )}
      </div>
    </section>
  );
}

// ==================================================
// MAIN SOLUTIONS PAGE
// ==================================================

function AnimatedStatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started || target <= 0) return;
    const duration = 2200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [started, target]);

  if (!match) return <>{value}</>;

  return (
    <motion.span
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true, amount: 0.2 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
}

export default function SolutionsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    solutions.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
    });
  }, []);

  const [selectedSolution, setSelectedSolution] = useState<number | null>(
    null
  );

  // Industry Statistics
  const stats = [
    {
      value: "500+",
      label: "Fleet Operators",
      icon: Truck,
    },
    {
      value: "1000+",
      label: "Vehicles Tracked",
      icon: Car,
    },
    {
      value: "50+",
      label: "School Buses",
      icon: Bus,
    },
    {
      value: "24/7",
      label: "Support Available",
      icon: Clock3,
    },
  ];

  // Scroll to Solutions
  const handleSelectSolution = (index: number) => {
    setSelectedSolution(index);

    window.setTimeout(() => {
      document.getElementById("solutions")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <main className="relative min-h-screen overflow-x-clip bg-white text-[#172B3A]">
      <Header />

      {/* HERO */}
      <HeroSection onSelectSolution={handleSelectSolution} />

      {/* SOLUTIONS GALLERY */}
      <SolutionsGallery
        selectedSolution={selectedSolution}
        setSelectedSolution={setSelectedSolution}
      />

      {/* INDUSTRY STATS */}
      <section
        id="industry-stats"
        className="relative scroll-mt-20 overflow-hidden bg-white px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 md:px-10 lg:pt-12 lg:pb-20"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute -left-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#7DDA58]/[0.06] blur-[100px]" />

        <div className="pointer-events-none absolute -right-40 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-100/60 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-7xl">
          {/* Heading */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="mb-10 text-center sm:mb-14 lg:mb-16"
          >
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#7DDA58]/15 bg-[#EAF7F1] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#7DDA58]">
              <Activity className="h-3.5 w-3.5" />

              Our Impact
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
              Trusted Across{" "}
              <span className="text-[#7DDA58]">Industries</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-7 text-slate-600 sm:text-base">
              Bringing smarter tracking, improved visibility, and dependable
              support to businesses and vehicle owners.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, index) => {
              const StatIcon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:border-[#7DDA58]/30 hover:shadow-xl hover:shadow-[#7DDA58]/10 sm:p-7 lg:p-8"
                >
                  <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#7DDA58]/15 bg-[#EAF7F1] transition-all duration-300 group-hover:bg-[#7DDA58] sm:mb-5 sm:h-12 sm:w-12">
                    <StatIcon className="h-5 w-5 text-[#7DDA58] transition-colors group-hover:text-white sm:h-6 sm:w-6" />
                  </div>

                  <div className="text-3xl font-bold tracking-tight text-[#7DDA58] sm:text-4xl md:text-5xl">
                    <AnimatedStatValue value={stat.value} />
                  </div>

                  <p className="mt-2 text-xs font-semibold text-slate-600 sm:mt-3 sm:text-sm md:text-base">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <CTASection
        title="Ready to Transform Your Operations?"
        description="Choose EnvoRobo GPS tracking solutions tailored to your industry needs. Get started today with a free consultation."
        primaryText=""
        primaryHref="/"
        secondaryText="Contact Sales"
        onSecondaryClick={() => setModalOpen(true)}
      />

      {/* SUPPORT MODAL */}
      <SupportModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      {/* FOOTER */}
      <Footer />
    </main>
  );
}
