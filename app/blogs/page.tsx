
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

// =====================================
// ARTICLE TYPE
// =====================================

interface Article {
  id: number;
  category: string;
  date: string;
  headline: string;
  excerpt: string;
  readTime: string;
  link: string;
  imageUrl: string;
  imageAlt: string;
  gradient: string;
  accent: string;
}

// =====================================
// ACCENT COLORS
// =====================================

const accentTextClasses: Record<string, string> = {
  cyan: "text-[#7DDA58]",
  red: "text-[#7DDA58]",
  emerald: "text-[#7DDA58]",
  purple: "text-[#7DDA58]",
  violet: "text-[#7DDA58]",
  orange: "text-[#7DDA58]",
};

// =====================================
// BLOG ARTICLES
// =====================================

const newsArticles: Article[] = [
  {
    id: 1,
    category: "Tracking",
    date: "01 Sept 2026",
    headline: "Top 10 Benefits of Installing OBD Tracker in Your Vehicle",
    excerpt:
      "Real-time location, engine diagnostics, theft alerts — discover why OBD is a must-have in 2025.",
    readTime: "6 min read",
    link: "/blogs/top-10-benefits-of-installing-obd-in-your-vehicle",
    imageUrl: "/blogs/top10.jpg",
    imageAlt: "EnvoRobo OBD GPS tracking device",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
  {
    id: 2,
    category: "Security",
    date: "15 June 2025",
    headline: "How to Keep Your Car Safe from Theft – 7 Expert Tips",
    excerpt:
      "From hidden GPS trackers to immobilizers — protect your car like a pro.",
    readTime: "5 min read",
    link: "/blogs/how-to-keep-your-car-safe-from-theft-7-expert-tips",
    imageUrl: "/blogs/safe_car.jpeg",
    imageAlt: "Car anti-theft protection",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
  {
    id: 3,
    category: "GPS Tech",
    date: "11 June 2025",
    headline: "What Is the Real Purpose of GPS in Modern Cars?",
    excerpt:
      "Beyond navigation: theft recovery, fleet management, insurance discounts & more.",
    readTime: "4 min read",
    link: "/blogs/what-is-the-purpose-of-having-gps-in-cars",
    imageUrl: "/blogs/gps.jpeg",
    imageAlt: "GPS technology in modern vehicles",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
  {
    id: 4,
    category: "Accessories",
    date: "28 August 2025",
    headline: "Best Car Accessories for New Car Owners in India 2025",
    excerpt:
      "Dash cams, tyre inflators, phone mounts and more accessories worth considering.",
    readTime: "7 min read",
    link: "/blogs/best-car-accessories-for-new-car-owners-in-india",
    imageUrl: "/blogs/accessories.jpeg",
    imageAlt: "Useful car accessories",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
  {
    id: 5,
    category: "Smart Tech",
    date: "05 June 2025",
    headline: "Smart Car Accessories That Make Driving Easier in 2025",
    excerpt:
      "Wireless CarPlay, HUD displays, voice assistants and other smart driving upgrades.",
    readTime: "8 min read",
    link: "/blogs/smart-car-accessories-that-make-driving-easier-in-2025",
    imageUrl: "/blogs/smart_car.jpeg",
    imageAlt: "Smart technology inside a modern car",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
  {
    id: 6,
    category: "Innovation",
    date: "22 June 2025",
    headline: "Beyond Tracking: How EnvoRobo Is Making Vehicle Management Smarter and Safer",
    excerpt:
      "Discover how EnvoRobo's advanced GPS tracking technology helps vehicle owners monitor live locations, enhance vehicle security, track driving activity, and manage vehicles more efficiently.",
    readTime: "5 min read",
    link: "/blogs/beyond-tracking-how-envorobo-is-making-vehicle-management-smarter-and-safer",
    imageUrl: "/blogs/Futuristic GPS Sedan on City Highway.png",
    imageAlt: "Digital car key technology",
    gradient: "from-[#7DDA58] to-emerald-400",
    accent: "emerald",
  },
];

// =====================================
// FEATURE DATA
// =====================================

const features = [
  {
    number: "01",
    title: "Expert Insights",
    description: "Helpful knowledge",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-6 w-6"
      >
        <path d="M12 3 14.8 8.2 21 9.1 16.5 13.5 17.6 19.7 12 16.8 6.4 19.7 7.5 13.5 3 9.1 9.2 8.2 12 3Z" />
        <path d="m9.5 11.8 1.6 1.6 3.5-3.5" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Latest Trends",
    description: "Technology updates",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-6 w-6"
      >
        <path d="M3 17.5 8.5 12l3.5 3.5L21 6.5" />
        <path d="M15 6.5h6v6" />
        <path d="M4 21h16" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Smart Mobility",
    description: "The future of driving",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="h-6 w-6"
      >
        <path d="M5 17h14l1-5-2-5H6l-2 5 1 5Z" />
        <path d="M4 12h16" />
        <path d="M7 17v2M17 17v2" />
        <circle cx="8" cy="15" r="1" />
        <circle cx="16" cy="15" r="1" />
      </svg>
    ),
  },
];

// =====================================
// BLOG PAGE
// =====================================

export default function BlogPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#172B3A]">

      {/* HEADER */}

      <Header />

      {/* =====================================
          GLOBAL LIGHT BACKGROUND
      ===================================== */}

      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-40 h-[450px] w-[450px] rounded-full bg-[#EAF7F1]/80 blur-[130px]" />

        <div className="absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-emerald-100/50 blur-[140px]" />

        <div className="absolute bottom-0 left-[35%] h-[350px] w-[350px] rounded-full bg-[#EAF7F1]/70 blur-[130px]" />

        {/* Subtle Grid */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,43,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative isolate z-10 flex min-h-[540px] items-center overflow-hidden px-5 pb-20 pt-8 sm:min-h-[620px] sm:px-8 sm:pb-24 sm:pt-12 lg:min-h-[720px] lg:px-12 lg:pb-28 lg:pt-[100px]">

        {/* HERO BACKGROUND */}

        <div className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src="/assets/Blog Hero Section.png"
            alt="EnvoRobo Blog Hero Background"
            fill
            priority
            className="object-cover object-center opacity-90 brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/65 via-white/30 to-transparent" />
        </div>

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto max-w-7xl lg:-translate-x-16 xl:-translate-x-24">

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">

            {/* HERO LEFT */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >

              {/* Heading */}

              <h1 className="text-4xl font-black leading-[1.1] tracking-tight text-[#172B3A] sm:text-5xl md:text-6xl lg:text-7xl">
                Ideas That
                <br />

                <span className="bg-gradient-to-r from-[#7DDA58] via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                  Move You.
                </span>
              </h1>

              {/* Description */}

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:mx-0 lg:text-lg">
                Explore expert insights, automotive innovations and the latest
                GPS technology trends shaping the future of smart mobility.
              </p>

              {/* Buttons */}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">

                <Link
                  href="#latest-articles"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#7DDA58] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#7DDA58]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#056B51] hover:shadow-[#7DDA58]/30"
                >
                  Explore Articles

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <span className="text-xs font-semibold tracking-wide text-slate-500">
                  KNOW MORE. DRIVE SMARTER.
                </span>
              </div>
            </motion.div>

            {/* HERO RIGHT - FEATURES */}

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="hidden"
            >
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_15px_55px_rgba(23,43,58,0.08)] sm:p-7">

                {/* Decorative Glow */}

                <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#7DDA58]/10 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-52 rounded-full bg-emerald-100/80 blur-3xl" />

                {/* Feature Heading */}

                <div className="relative mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7DDA58]">
                      What You’ll Discover
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Knowledge for smarter journeys
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#7DDA58]/15 bg-[#EAF7F1] p-2.5 text-[#7DDA58]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      className="h-6 w-6"
                    >
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                      <path d="M8 7h8M8 11h8" />
                    </svg>
                  </div>
                </div>

                {/* Feature Cards */}

                <div className="relative space-y-3">
                  {features.map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.2 + index * 0.1,
                      }}
                      className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-[#F8FBFA] p-4 transition-all duration-300 hover:border-[#7DDA58]/30 hover:bg-[#EAF7F1]/70"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#7DDA58]/15 bg-[#EAF7F1] text-[#7DDA58] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#7DDA58] group-hover:text-white">
                        {feature.icon}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-bold text-[#172B3A] sm:text-base">
                            {feature.title}
                          </h3>

                          <span className="text-[10px] font-semibold text-slate-400">
                            {feature.number}
                          </span>
                        </div>

                        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                          {feature.description}
                        </p>
                      </div>

                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-[#7DDA58]" />
                    </motion.div>
                  ))}
                </div>

                {/* Card Footer */}

                <div className="relative mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    EnvoRobo • Smart Mobility
                  </span>

                  <span className="text-xs font-bold text-[#7DDA58]">
                    06 Articles
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Divider */}

          <div className="mt-9 h-px w-full bg-gradient-to-r from-transparent via-[#7DDA58]/30 to-transparent" />
        </div>
      </section>

      {/* =====================================
          LATEST ARTICLES
      ===================================== */}

      <section
        id="latest-articles"
        className="relative z-10 bg-white/70 px-5 pb-20 pt-10 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1 w-8 rounded-full bg-[#7DDA58]" />

                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#7DDA58]">
                  Explore Our Knowledge Hub
                </span>
              </div>

              <h2 className="text-4xl font-black tracking-tight text-[#172B3A] sm:text-5xl md:text-6xl">
                Latest{" "}
                <span className="bg-gradient-to-r from-[#7DDA58] to-emerald-500 bg-clip-text text-transparent">
                  Articles
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Stay informed with practical tips, expert advice and the latest
                developments in automotive technology.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#7DDA58]/15 bg-[#EAF7F1] px-4 py-2 text-xs font-semibold text-[#7DDA58]">
              {newsArticles.length} Insights to Explore
            </span>
          </motion.div>

          {/* ARTICLES GRID */}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsArticles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(23,43,58,0.045)] transition-all duration-300 hover:border-[#7DDA58]/30 hover:shadow-[0_18px_45px_rgba(7,135,101,0.10)]"
              >

                {/* Top Gradient Border */}

                <div
                  className={`absolute left-0 right-0 top-0 z-20 h-[3px] bg-gradient-to-r ${article.gradient}`}
                />

                {/* Article Image */}

                <Link
                  href={article.link}
                  className="relative block h-56 overflow-hidden bg-[#F8FBFA]"
                >
                  <Image
                    src={article.imageUrl}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={75}
                    loading="lazy"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Image Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B3A]/65 via-transparent to-transparent" />

                  {/* Category */}

                  <div className="absolute left-4 top-4">
                    <span className="rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#172B3A] shadow-sm backdrop-blur-md">
                      {article.category}
                    </span>
                  </div>

                  {/* Article Number */}

                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/90 text-xs font-bold text-[#7DDA58] shadow-sm backdrop-blur-md">
                    {String(article.id).padStart(2, "0")}
                  </div>

                  {/* Image Footer */}

                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      EnvoRobo Journal
                    </span>
                  </div>
                </Link>

                {/* Article Content */}

                <div className="p-5 sm:p-6">

                  {/* Date & Read Time */}

                  <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#7DDA58]" />
                      {article.date}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#7DDA58]" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Headline */}

                  <Link href={article.link}>
                    <h3 className="min-h-[3.5rem] text-lg font-bold leading-snug text-[#172B3A] transition-colors duration-300 group-hover:text-[#7DDA58]">
                      {article.headline}
                    </h3>
                  </Link>

                  {/* Excerpt */}

                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-600">
                    {article.excerpt}
                  </p>

                  {/* Read More */}

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <Link
                      href={article.link}
                      className={`inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3 ${
                        accentTextClasses[article.accent] ||
                        "text-[#7DDA58]"
                      }`}
                    >
                      Read Article

                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================
          CTA SECTION
      ===================================== */}

      <CTASection
        title="Ready to Upgrade Your Drive?"
        description="Join thousands of Indian drivers who trust EnvoRobo for cutting-edge GPS, security & smart tech."
        primaryText="Explore Products"
        primaryHref="/#products"
        secondaryText="Back to Home"
        onSecondaryClick={() => router.push("/")}
        className="bg-gradient-to-b from-white via-[#EAF7F1]/50 to-white"
      />

      {/* FOOTER */}

      <Footer />
    </main>
  );
}
