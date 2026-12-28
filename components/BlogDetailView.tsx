"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogDetailData {
  category: string;
  date: string;
  readTime: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  neuralBenefits: string[];
  sections: BlogSection[];
}

const blogRoutes = [
  "/blogs/top-10-benefits-of-installing-obd-in-your-vehicle",
  "/blogs/how-to-keep-your-car-safe-from-theft-7-expert-tips",
  "/blogs/what-is-the-purpose-of-having-gps-in-cars",
  "/blogs/best-car-accessories-for-new-car-owners-in-india",
  "/blogs/smart-car-accessories-that-make-driving-easier-in-2025",
  "/blogs/beyond-tracking-how-envorobo-is-making-vehicle-management-smarter-and-safer",
];

export default function BlogDetailView({ data }: { data: BlogDetailData }) {
  const pathname = usePathname();
  const router = useRouter();
  const normalizedPath = pathname.replace(/\/$/, "");
  const currentIndex = blogRoutes.indexOf(normalizedPath);
  const prevRoute =
    currentIndex >= 0
      ? blogRoutes[(currentIndex - 1 + blogRoutes.length) % blogRoutes.length]
      : blogRoutes[0];
  const nextRoute =
    currentIndex >= 0
      ? blogRoutes[(currentIndex + 1) % blogRoutes.length]
      : blogRoutes[1];

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#172B3A]">
      <Header />

      {/* GLOBAL LIGHT BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-40 h-[450px] w-[450px] rounded-full bg-[#EAF7F1]/80 blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-emerald-100/50 blur-[140px]" />
        <div className="absolute bottom-0 left-[35%] h-[350px] w-[350px] rounded-full bg-[#EAF7F1]/70 blur-[130px]" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,43,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* HERO SECTION */}
      <section className="relative isolate z-10 overflow-hidden px-5 pb-10 pt-0 sm:px-8 lg:px-12 lg:pb-14">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1]/70" />
          <div className="absolute -right-20 top-10 h-80 w-80 rounded-full bg-[#7DDA58]/10 blur-[110px]" />
          <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-emerald-100/60 blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-black leading-[1.15] tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl">
              {data.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {data.tagline}
            </p>
          </motion.div>

          {/* FEATURED IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative mt-8"
          >
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)]">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                <Image
                  src={data.imageUrl}
                  alt={data.imageAlt}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push(prevRoute)}
              aria-label="Previous blog"
              className="absolute -left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] shadow-md transition-all hover:bg-[#7DDA58] hover:text-white sm:-left-5 lg:-left-14 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => router.push(nextRoute)}
              aria-label="Next blog"
              className="absolute -right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] shadow-md transition-all hover:bg-[#7DDA58] hover:text-white sm:-right-5 lg:-right-14 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ARTICLE BODY & NEURAL BENEFITS */}
      <section className="relative z-10 px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
          {/* LEFT: DETAILS & SECTIONS */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_12px_36px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:p-8"
          >
            <p className="text-base leading-relaxed text-slate-700 sm:text-[17px]">
              {data.description}
            </p>

            <div className="h-px w-full bg-slate-200/70" />

            <div className="space-y-6">
              {data.sections.map((section, idx) => (
                <div key={idx} className="space-y-2">
                  <h2 className="text-xl font-bold text-[#172B3A]">
                    {section.heading}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: NEURAL BENEFITS */}
          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sticky top-24 rounded-3xl border border-[#7DDA58]/20 bg-gradient-to-br from-[#EAF7F1]/80 via-white to-[#F8FBFA] p-6 shadow-[0_16px_40px_rgba(7,135,101,0.08)] sm:p-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#7DDA58]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#7DDA58]">
              <Cpu className="h-4 w-4" />
              Neural Benefits
            </div>

            <h3 className="text-xl font-extrabold text-[#172B3A]">
              Why Smart Drivers Choose EnvoRobo
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              AI-assisted telemetry and real-time vehicle intelligence built for
              everyday safety and control.
            </p>

            <ul className="mt-5 space-y-3.5">
              {data.neuralBenefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white/90 p-3.5 text-sm font-medium text-[#172B3A] shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7DDA58]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/#products"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#7DDA58] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#7DDA58]/20 transition-all hover:bg-[#066d52]"
            >
              Explore EnvoRobo Devices
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.aside>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
