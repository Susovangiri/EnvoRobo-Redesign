"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { motion } from "motion/react";
import StarBorder from "@/components/StarBorder";

import {
  ArrowRight,
  MapPin,
  ShieldCheck,
  Radio,
  Navigation,
  Package,
} from "lucide-react";

// ------------------
// Counter Component
// ------------------

const Counter = ({
  target,
  duration = 1500,
  suffix = "",
}: {
  target: number;
  duration?: number;
  suffix?: string;
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const easedProgress = Math.pow(progress, 3);

      setValue(Math.floor(easedProgress * target));

      if (progress < 1) {
        rafId = requestAnimationFrame(loop);
      }
    };

    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return (
    <span>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
};

// ------------------
// Hero Section
// ------------------

const HeroSection = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Scroll to section

  const scrollToId = useCallback((id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    const header = document.querySelector("header");

    const headerHeight = header ? header.getBoundingClientRect().height : 0;

    const offset = id === "features" ? 12 : -12;
    const targetPosition =
      element.getBoundingClientRect().top + window.scrollY - headerHeight + offset;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "instant",
    });
  }, []);

  // Navigate or scroll

  const navigateOrScroll = (id: string) => {
    if (pathname === "/") {
      scrollToId(id);
    } else {
      try {
        sessionStorage.setItem("homeTarget", id);
      } catch {
        // Ignore storage errors
      }

      router.push("/");
    }
  };

  // Handle pending navigation

  useEffect(() => {
    if (pathname !== "/") return;

    let target = "";

    try {
      target = sessionStorage.getItem("homeTarget") || "";
    } catch {
      return;
    }

    if (!target) return;

    let attempts = 0;
    let rafId = 0;

    const findAndScroll = () => {
      const element = document.getElementById(target);

      if (element) {
        scrollToId(target);

        try {
          sessionStorage.removeItem("homeTarget");
        } catch {
          // Ignore storage errors
        }

        return;
      }

      attempts += 1;

      if (attempts < 20) {
        rafId = requestAnimationFrame(findAndScroll);
      }
    };

    rafId = requestAnimationFrame(findAndScroll);

    return () => cancelAnimationFrame(rafId);
  }, [pathname, scrollToId]);

  // Statistics

  const statistics = [
    {
      value: 10000,
      suffix: "+",
      label: "Happy Clients",
      description: "Growing customer trust",
    },
    {
      value: 50000,
      suffix: "+",
      label: "Vehicles Tracked",
      description: "Connected on the road",
    },
    {
      value: null,
      suffix: "",
      label: "Live Monitoring",
      description: "Around-the-clock support",
    },
  ];

  return (
    <section
      className="
        relative isolate flex w-full items-center
        overflow-hidden bg-white
        px-5 pt-6 pb-8
        sm:px-8 sm:pt-8 sm:pb-10
        lg:min-h-[calc(100svh-var(--header-height,76px))]
        lg:px-12 lg:py-5
        xl:px-16
      "
    >
      {/* BACKGROUND VIDEO */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover object-center opacity-85"
        >
          <source
            src="/assets/hero section animated video.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/40 to-transparent" />
      </div>

      {/* MAIN CONTAINER */}

      <div
        className="
          relative z-10 mx-auto grid w-full
          max-w-[1240px] grid-cols-1
          items-center gap-9
          lg:grid-cols-2 lg:gap-10
          xl:gap-16
        "
      >
        {/* LEFT CONTENT */}

        <div
          className="
            flex w-full flex-col
            items-center text-center
            lg:items-start lg:text-left
          "
        >
          {/* MAIN HEADING */}

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              w-full max-w-[680px]
              text-[34px] font-extrabold
              leading-[1.12] tracking-[-0.045em]
              text-slate-900
              sm:text-5xl md:text-[54px]
              lg:text-[46px] xl:text-[56px]
            "
          >
            Drive smarter with
            <br />
            cutting-edge GPS
            <br />
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 bg-clip-text text-transparent">
              tracking technology.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              mt-4 w-full max-w-[620px]
              text-[13px] font-medium leading-[1.7]
              text-[#172B3A]
              sm:text-sm sm:leading-6
              xl:text-[14px]
            "
          >
            EnvoRobo delivers advanced GPS tracking systems for all types of
            vehicles, featuring real-time location tracking, remote engine lock,
            smart parking mode, fuel monitoring, AI-powered anti-theft alerts,
            and geo-fencing. Our B2B solutions offer customizable fleet
            management software, white-label GPS apps, and devices to optimize
            operations, enhance vehicle security, and reduce costs.
          </motion.p>

          {/* BUTTONS */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="
              mt-6 flex w-full flex-col
              items-center gap-3
              sm:w-auto sm:flex-row
              lg:items-start
            "
          >
            <StarBorder
              type="button"
              onClick={() => navigateOrScroll("products")}
              color="#00CBE7"
              trailColor="#00CBE7"
              duration={4}
              stars={1}
              trailLength={0.35}
              thickness={1.5}
              radius={12}
              glow={0.7}
              hover="lap"
              clickPulse
              theme="dark"
              backgroundColor="linear-gradient(to right, #0891b2, #1d4ed8)"
              textColor="#ffffff"
              className="group w-full h-[52px] px-5 text-sm font-bold whitespace-nowrap shadow-lg shadow-cyan-600/20 sm:w-[190px]"
            >
              <Package size={16} className="shrink-0" />
              Explore Products
            </StarBorder>

            <StarBorder
              type="button"
              onClick={() => navigateOrScroll("features")}
              color="#7DDA58"
              trailColor="#10b981"
              duration={4}
              stars={1}
              trailLength={0.3}
              thickness={1.5}
              radius={12}
              glow={0.6}
              hover="lap"
              clickPulse
              theme="light"
              backgroundColor="#ffffff"
              textColor="#334155"
              borderColor="rgba(203, 213, 225, 1)"
              className="w-full h-[52px] px-7 text-sm font-bold sm:w-[190px]"
            >
              Key Features
            </StarBorder>
          </motion.div>

          {/* STATISTICS BOXES */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="
              mt-7 grid w-full max-w-[620px]
              grid-cols-3 gap-2
              sm:gap-3
            "
          >
            {statistics.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="
                  group flex min-h-[112px]
                  flex-col items-center justify-center
                  rounded-2xl border border-slate-200
                  bg-white/90 px-2 py-4
                  text-center
                  shadow-[0_5px_20px_rgba(15,23,42,0.04)]
                  transition-all duration-500 ease-out
                  hover:border-cyan-200
                  hover:shadow-[0_12px_30px_rgba(8,135,101,0.10)]
                  sm:min-h-[125px] sm:px-3
                  lg:items-start lg:text-left
                "
              >
                <h3
                  className="
                    text-xl font-extrabold
                    tracking-tight text-slate-900
                    transition-colors duration-300
                    group-hover:text-[#7DDA58]
                    sm:text-2xl lg:text-[28px]
                  "
                >
                  {stat.value !== null ? (
                    <Counter target={stat.value} suffix={stat.suffix} />
                  ) : (
                    "24/7"
                  )}
                </h3>

                <p
                  className="
                    mt-1 text-[11px] font-bold
                    leading-tight text-slate-700
                    sm:text-xs lg:text-sm
                  "
                >
                  {stat.label}
                </p>

                <p
                  className="
                    mt-1 hidden text-[10px]
                    leading-4 text-slate-400
                    sm:block lg:text-[11px]
                  "
                >
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT VISUAL - 15PX DOWN ON DESKTOP */}

        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="
            hidden
          "
        >
          {/* IMAGE CONTAINER */}

          <div
            className="
              relative aspect-[4/3] w-full
              overflow-hidden rounded-[28px]
              border border-slate-200
              bg-slate-100
              shadow-[0_25px_70px_rgba(15,23,42,0.12)]
            "
          >
            {/* IMAGE OVERLAY */}

            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-slate-950/35
                via-transparent
                to-transparent
              "
            />

            {/* IMAGE BOTTOM LABEL */}

            <div
              className="
                absolute bottom-4 left-4 right-4
                flex items-center justify-between gap-3
                rounded-2xl border border-white/30
                bg-white/90 p-3 shadow-lg
                backdrop-blur-xl
                sm:bottom-6 sm:left-6 sm:right-6 sm:p-4
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-11 w-11 items-center justify-center
                    rounded-xl bg-cyan-100 text-cyan-700
                  "
                >
                  <Navigation size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Connected GPS Technology
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Smart vehicle monitoring
                  </p>
                </div>
              </div>

              <div
                className="
                  flex h-9 w-9 items-center justify-center
                  rounded-full bg-green-100 text-green-600
                "
              >
                <ShieldCheck size={19} />
              </div>
            </div>
          </div>

          {/* FLOATING LOCATION CARD */}

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -left-4 top-10
              hidden items-center gap-3
              rounded-2xl border border-slate-200
              bg-white p-4 shadow-xl
              shadow-slate-900/10
              sm:flex lg:-left-10
            "
          >
            <div
              className="
                flex h-11 w-11 items-center justify-center
                rounded-xl bg-cyan-50 text-cyan-700
              "
            >
              <MapPin size={22} />
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500">
                Vehicle Location
              </p>

              <p className="mt-1 text-sm font-bold text-slate-900">
                Live GPS Updates
              </p>
            </div>
          </motion.div>

          {/* FLOATING MONITORING CARD */}

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="
              absolute -right-3 top-1/2
              hidden items-center gap-3
              rounded-2xl border border-slate-200
              bg-white p-4 shadow-xl
              shadow-slate-900/10
              sm:flex lg:-right-8
            "
          >
            <div
              className="
                flex h-11 w-11 items-center justify-center
                rounded-xl bg-blue-50 text-blue-700
              "
            >
              <Radio size={22} />
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500">
                Smart Monitoring
              </p>

              <p className="mt-1 text-sm font-bold text-slate-900">
                Stay Connected
              </p>
            </div>
          </motion.div>

          {/* LIVE TRACKING BADGE */}

          <div
            className="
              absolute right-5 top-5
              flex items-center gap-2
              rounded-full border border-white/40
              bg-white/90 px-3 py-2
              shadow-lg backdrop-blur-md
              sm:right-7 sm:top-7
            "
          >
            <span className="relative flex h-2 w-2">
              <span
                className="
                  absolute inline-flex h-full w-full
                  animate-ping rounded-full
                  bg-green-500 opacity-70
                "
              />

              <span
                className="
                  relative inline-flex h-2 w-2
                  rounded-full bg-green-600
                "
              />
            </span>

            <span className="text-[10px] font-bold text-slate-800 sm:text-xs">
              Live Tracking Active
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
