"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";

import {
  MapPin,
  Lock,
  Zap,
  Shield,
  Navigation,
  Battery,
  Gauge,
  History,
  Fuel,
  Brain,
  Play,
  Pause,
} from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Live Location",
    video: "/assets/Vehicle_GPS_tracking_animation_7d4aa8ec.mp4",
    poster: "/assets/thumbnails/live-location.jpg",
    description:
      "Track your vehicle in real time with accurate GPS updates and complete visibility of its location and movement.",
  },
  {
    icon: Lock,
    title: "Remote Engine Lock",
    video: "/assets/Smartphone_activating_vehicle_re…_c512ced1.mp4",
    poster: "/assets/thumbnails/remote-engine-lock.jpg",
    description:
      "Secure your vehicle with remote engine control through the mobile application whenever authorized operation is required.",
  },
  {
    icon: Zap,
    title: "Ignition On/Off Sense",
    video: "/assets/GPS_tracking_ignition_notificati…_d53d7967.mp4",
    poster: "/assets/thumbnails/ignition.jpg",
    description:
      "Receive instant notifications whenever your vehicle ignition is switched on or off.",
  },
  {
    icon: Shield,
    title: "Anti Theft",
    video:
      "/assets/Firefly Create a high-quality 8-second animated video for a professional Vehicle GPS Tracking websit.mp4",
    poster: "/assets/thumbnails/anti-theft.jpg",
    description:
      "Improve vehicle security with movement detection, instant alerts and reliable GPS tracking.",
  },
  {
    icon: Navigation,
    title: "Multiple Pro Geofence",
    video:
      "/assets/Hailuo_Video_Create a premium 8-second anim_587060633129299972.mp4",
    poster: "/assets/thumbnails/geofence.jpg",
    description:
      "Set multiple virtual boundaries and receive notifications whenever your vehicle enters or leaves a designated area.",
  },
  {
    icon: Battery,
    title: "Battery Cut Alarm",
    video: "/assets/Vehicle_GPS_tracking_alarm_anima…_e3752306.mp4",
    poster: "/assets/thumbnails/battery-alarm.jpg",
    description:
      "Get immediate alerts if your vehicle's main battery is disconnected or tampered with.",
  },
  {
    icon: Gauge,
    title: "Speed Monitoring",
    video: "/assets/Vehicle_GPS_speed_monitoring_ani…_22519652.mp4",
    poster: "/assets/thumbnails/speed-monitoring.jpg",
    description:
      "Monitor vehicle speed and receive customizable alerts when predefined speed limits are exceeded.",
  },
  {
    icon: History,
    title: "Vehicle History Playback",
    video: "/assets/Vehicle_GPS_tracking_video_anima…_931bbd75.mp4",
    poster: "/assets/thumbnails/vehicle-history.jpg",
    description:
      "Review previous journeys with detailed route playback, travel history and vehicle stop analysis.",
  },
  {
    icon: Fuel,
    title: "Fuel Monitoring",
    video: "/assets/Vehicle_fuel_monitoring_system_a…_78af3149.mp4",
    poster: "/assets/thumbnails/fuel-monitoring.jpg",
    description:
      "Monitor fuel consumption, identify unusual fuel loss and improve vehicle operating efficiency.",
  },
  {
    icon: Brain,
    title: "AI Vehicle Management",
    video:
      "/assets/Hailuo_Video_Create a premium, futuristic 8_587255178349592576.mp4",
    poster: "/assets/thumbnails/ai-management.jpg",
    description:
      "Use intelligent vehicle insights, predictive maintenance information and driving analysis for smarter management.",
  },
];

type Feature = (typeof features)[number];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const Icon = feature.icon;

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    let metadataTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (video.preload === "none") {
            metadataTimer = setTimeout(() => {
              video.preload = "metadata";
            }, 150);
          }
        } else {
          if (metadataTimer) {
            clearTimeout(metadataTimer);
            metadataTimer = null;
          }
          if (!video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(card);

    return () => {
      if (metadataTimer) clearTimeout(metadataTimer);
      observer.disconnect();
      video.pause();
    };
  }, []);

  const playVideo = async () => {
    const video = videoRef.current;
    if (!video || !video.paused) return;

    try {
      setIsLoading(true);
      await video.play();
      setIsPlaying(true);
      setIsLoading(false);
    } catch {
      setIsPlaying(false);
      setIsLoading(false);
    }
  };

  const pauseVideo = () => {
    const video = videoRef.current;
    if (!video || video.paused) return;

    video.pause();
    setIsPlaying(false);
    setIsLoading(false);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={playVideo}
      onMouseLeave={pauseVideo}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.3,
        delay: (index % 5) * 0.04,
      }}
      className="
        group flex min-w-0 flex-col overflow-hidden
        rounded-2xl border border-slate-200
        bg-white shadow-sm
        transition-all duration-300
        hover:border-[#7DDA58]/40
        hover:shadow-[0_12px_30px_rgba(7,135,101,0.10)]
      "
    >
      {/* FEATURE TITLE */}

      <div className="flex items-center gap-3 px-5 pb-4 pt-5">
        <div
          className="
            flex h-10 w-10 shrink-0 items-center justify-center
            rounded-xl bg-[#EAF7F1] text-[#7DDA58]
          "
        >
          <Icon className="h-5 w-5" />
        </div>

        <h3
          className="
          text-base font-bold leading-snug
          text-[#172B3A]
          transition-colors duration-300
          group-hover:text-[#7DDA58]
          md:text-lg
        "
        >
          {feature.title}
        </h3>
      </div>

      {/* VIDEO */}

      <div
        className="
          relative mx-4 aspect-video overflow-hidden
          rounded-xl bg-[#F1F7F4]
        "
      >
        <video
          ref={videoRef}
          src={feature.video}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => {
            setIsPlaying(true);
            setIsLoading(false);
            setHasError(false);
          }}
          onPlaying={() => setIsLoading(false)}
          onWaiting={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onPause={() => {
            setIsPlaying(false);
            setIsLoading(false);
          }}
          onError={() => {
            setHasError(true);
            setIsPlaying(false);
            setIsLoading(false);
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {!isPlaying && (
          <div className="pointer-events-none absolute inset-0 bg-black/10" />
        )}

        {hasError && (
          <div
            className="
            absolute inset-0 flex items-center justify-center
            bg-slate-100/95 p-4 text-center
            text-xs font-medium text-slate-700
          "
          >
            Video could not be loaded. Please check the video file path.
          </div>
        )}

        {!isPlaying && !hasError && (
          <span
            className="
            pointer-events-none absolute bottom-4 left-3
            rounded-md bg-black/60 px-2.5 py-1
            text-[10px] font-semibold text-white
          "
          >
            Click to play
          </span>
        )}
      </div>

      {/* DESCRIPTION */}

      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <p
          className="
          text-sm font-medium leading-7
          text-slate-700
        "
        >
          {feature.description}
        </p>
      </div>
    </motion.article>
  );
}

// ==========================================
// MAIN FEATURES SECTION
// ==========================================

export default function FeaturesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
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

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const activeFeature = features[activeIndex] ?? features[0];
  const stepNumber = String(activeIndex + 1).padStart(2, "0");
  const totalSteps = String(features.length).padStart(2, "0");

  return (
    <section
      id="features"
      className="
        scroll-mt-24
        overflow-x-clip
        bg-white
        px-4 py-16
        sm:px-6
        md:px-8 md:py-20
        lg:py-24
      "
    >
      {/* CONTENT WRAPPER - MOVE WHOLE SECTION UP 50PX */}

      <div className="relative mx-auto max-w-[1600px] -translate-y-[50px]">
        {/* SECTION HEADER */}

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
        >
          <h2
            className="
            mb-5 text-3xl
            font-bold tracking-tight
            text-[#172B3A]
            md:text-5xl
          "
          >
            Key <span className="text-[#7DDA58]">Features</span>
          </h2>

          <p
            className="
            mx-auto max-w-3xl
            text-base font-medium
            leading-relaxed text-slate-600
            md:text-lg
          "
          >
            Explore the intelligent features of EnvoRobo GPS tracking
            technology, designed to improve vehicle security, visibility and
            operational efficiency.
          </p>
        </motion.div>

        {/* SCROLL-DRIVEN FEATURES LAYOUT */}

        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          {/* LEFT STICKY MEDIA BOX */}
          <div className="sticky top-[132px] z-20 bg-white pb-3 lg:top-[calc(50vh-140px)] lg:bg-transparent lg:pb-0 lg:self-start">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFeature.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute inset-0 h-full w-full"
                >
                  <video
                    key={activeFeature.video}
                    src={activeFeature.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* STEP COUNTER BADGE */}
              <div className="pointer-events-none absolute bottom-4 left-4 z-10 inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/60 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-md">
                <span className="text-sm text-emerald-300">{stepNumber}</span>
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
            <div className="space-y-14 py-2 sm:space-y-20">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = index === activeIndex;
                const num = String(index + 1).padStart(2, "0");

                return (
                  <div
                    key={feature.title}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    onClick={() => setActiveIndex(index)}
                    className={`relative cursor-pointer transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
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

                    {/* STEP LABEL */}
                    <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#7DDA58]">
                      <Icon className="h-4 w-4" />
                      <span>STEP {num}</span>
                    </div>

                    {/* TITLE */}
                    <h3 className="text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-3xl">
                      {feature.title}
                    </h3>

                    {/* DESCRIPTION */}
                    <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base sm:leading-7">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
