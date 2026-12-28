
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import StarBorder from "@/components/StarBorder";

import {
  CheckCircle,
  Clock,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Layers,
  ArrowUpRight,
} from "lucide-react";

import { products, Product } from "@/lib/products";

// ==========================================
// SLIDE ANIMATION
// ==========================================

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),

  center: {
    x: "0%",
    opacity: 1,
  },

  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
  }),
};

// ==========================================
// PRODUCT CARD
// ==========================================

function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const numImages = product.images.length;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const isAutoPausedRef = useRef(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || numImages <= 1) return;

    let interval: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!isAutoPausedRef.current) {
            setCurrentImageIndex(0);
            if (!interval) {
              const intervalMs = 6500 + index * 2000;
              interval = setInterval(() => {
                if (!isAutoPausedRef.current) {
                  setSlideDirection(1);
                  setCurrentImageIndex((prev) => (prev + 1) % numImages);
                }
              }, intervalMs);
            }
          }
        } else {
          if (interval) {
            clearInterval(interval);
            interval = null;
          }
          if (!isAutoPausedRef.current) {
            setCurrentImageIndex(0);
          }
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [numImages, index]);

  const onPrev = () => {
    if (numImages <= 1) return;
    isAutoPausedRef.current = true;
    setSlideDirection(-1);
    setCurrentImageIndex((prev) => (prev - 1 + numImages) % numImages);
  };

  const onNext = () => {
    if (numImages <= 1) return;
    isAutoPausedRef.current = true;
    setSlideDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % numImages);
  };

  const onDotClick = (newIndex: number) => {
    isAutoPausedRef.current = true;
    setSlideDirection(newIndex >= currentImageIndex ? 1 : -1);
    setCurrentImageIndex(newIndex);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -7 }}
      className="group relative flex flex-col overflow-visible rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(23,43,58,0.05)] transition-all duration-300 hover:border-[#7DDA58]/40 hover:shadow-[0_15px_40px_rgba(7,135,101,0.12)]"
    >
      {/* PRODUCT BADGES */}

      <div className="pointer-events-none absolute -top-3 left-4 right-4 z-20 flex items-center justify-between">
        {product.badge ? (
          <div
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide shadow-sm ${
              product.status === "upcoming"
                ? "border-purple-200 bg-purple-50 text-purple-700"
                : product.badge === "Best Value"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : product.badge === "New Release"
                ? "border-orange-200 bg-orange-50 text-orange-700"
                : "border-[#7DDA58]/20 bg-[#EAF7F1] text-[#7DDA58]"
            }`}
          >
            {product.status === "upcoming" ? (
              <Clock className="h-3 w-3" />
            ) : product.badge === "New Release" ? (
              <Sparkles className="h-3 w-3" />
            ) : null}

            {product.badge}
          </div>
        ) : (
          <div />
        )}

        {/* IMAGE COUNTER */}

        {numImages > 1 && (
          <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-semibold text-[#7DDA58] shadow-sm backdrop-blur-md">
            <Layers className="h-3 w-3" />

            <span>
              {currentImageIndex + 1}/{numImages}
            </span>
          </div>
        )}
      </div>

      {/* ================================== */}
      {/* PRODUCT IMAGE SLIDER */}
      {/* ================================== */}

      <div className="relative h-72 w-full overflow-hidden bg-gradient-to-b from-[#F8FBFA] via-white to-[#EAF7F1]/60 sm:h-80">
        {numImages > 0 ? (
          <AnimatePresence
            initial={false}
            mode="sync"
            custom={slideDirection}
          >
            <motion.div
              key={currentImageIndex}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: {
                  type: "tween",
                  duration: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: {
                  duration: 0.18,
                },
              }}
              className="absolute inset-0 h-full w-full"
            >
              <Link
                href={`/products/${product.slug}`}
                className="relative block h-full w-full"
                aria-label={`View ${product.name} details`}
              >
                <Image
                  src={product.images[currentImageIndex]}
                  alt={`${product.name} - View ${currentImageIndex + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={index === 0}
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-medium text-slate-600">
            Product image coming soon
          </div>
        )}

        {/* NAVIGATION ARROWS */}

        {numImages > 1 && (
          <>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onPrev();
              }}
              type="button"
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] opacity-100 shadow-md transition-all duration-300 hover:bg-[#7DDA58] hover:text-white md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onNext();
              }}
              type="button"
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] opacity-100 shadow-md transition-all duration-300 hover:bg-[#7DDA58] hover:text-white md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* PAGINATION DOTS */}

            <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onDotClick(i)}
                  aria-label={`Slide ${i + 1}`}
                  aria-pressed={i === currentImageIndex}
                  className={`cursor-pointer rounded-full transition-all duration-300 ${
                    i === currentImageIndex
                      ? "h-1.5 w-5 bg-[#7DDA58]"
                      : "h-1.5 w-1.5 bg-slate-300 hover:bg-slate-500"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* ================================== */}
      {/* PRODUCT DETAILS */}
      {/* ================================== */}

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-xl font-bold text-[#172B3A] transition-colors duration-300 group-hover:text-[#7DDA58]">
              {product.name}
            </h3>
          </Link>

          {product.subtitle && (
            <p className="mt-1 text-xs font-semibold text-[#7DDA58]">
              {product.subtitle}
            </p>
          )}

          <Link href={`/products/${product.slug}`}>
            <p className="mt-3 line-clamp-2 text-sm font-medium leading-relaxed text-slate-600 transition-colors hover:text-slate-800">
              {product.description}
            </p>
          </Link>

          {/* KEY FEATURES */}

          <ul className="space-y-2.5 pt-5">
            {product.highlights.map((feat, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-xs font-medium text-slate-700"
              >
                <CheckCircle className="h-4 w-4 shrink-0 text-[#7DDA58]" />

                <span className="truncate">
                  {feat.label}:{" "}
                  <strong className="font-bold text-[#172B3A]">
                    {feat.value}
                  </strong>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* PRICE & BUTTON */}

        <div className="mt-6 border-t border-slate-100 pt-5">
          {product.status === "in-stock" ? (
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-2xl font-bold text-[#172B3A]">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>

                {product.originalPrice > 0 && (
                  <span className="ml-2 text-xs font-medium text-slate-500 line-through">
                    ₹{product.originalPrice.toLocaleString("en-IN")}
                  </span>
                )}
              </div>

              {/* BUY NOW */}

              <StarBorder
                as={Link}
                href={`/products/${product.slug}`}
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
                backgroundColor="linear-gradient(to right, #7DDA58, #056B51)"
                textColor="#ffffff"
                className="px-4 py-2.5 text-sm font-semibold shadow-md shadow-[#7DDA58]/15"
              >
                Buy Now
                <ArrowUpRight className="h-4 w-4" />
              </StarBorder>
            </div>
          ) : (
            <div className="py-2 text-center">
              <span className="inline-flex items-center gap-2 rounded-lg bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-purple-500" />
                {product.badge}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ==========================================
// MAIN PRODUCT SECTION
// ==========================================

export default function ProductSection() {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);

  // COMMON AUTOMATIC SLIDER

  useEffect(() => {
    const hasMultipleImages = products.some(
      (product) => product.images.length > 1
    );

    if (!hasMultipleImages) return;

    const interval = setInterval(() => {
      setSlideDirection(1);
      setActiveImageIndex((prev) => prev + 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // COMMON PREVIOUS

  const handlePrev = () => {
    setSlideDirection(-1);
    setActiveImageIndex((prev) => Math.max(0, prev - 1));
  };

  // COMMON NEXT

  const handleNext = () => {
    setSlideDirection(1);
    setActiveImageIndex((prev) => prev + 1);
  };

  // COMMON DOT CLICK

  const handleDotClick = (newIndex: number) => {
    setSlideDirection(
      newIndex > activeImageIndex ? 1 : -1
    );

    setActiveImageIndex(newIndex);
  };

  return (
    <section
      id="products"
      className="relative scroll-mt-[88px] overflow-x-clip bg-white px-4 pb-16 pt-8 text-[#172B3A] md:px-8 md:pb-20 md:pt-10"
    >
      {/* BACKGROUND DECORATIVE ELEMENTS */}

      <div className="pointer-events-none absolute left-0 top-20 h-80 w-80 rounded-full bg-[#EAF7F1] opacity-60 blur-3xl" />

      <div className="pointer-events-none absolute bottom-10 right-0 h-96 w-96 rounded-full bg-[#EAF7F1] opacity-50 blur-3xl" />

      {/* ENTIRE CONTENT MOVED UP BY 50PX */}

      <div className="relative z-10 mx-auto max-w-[1600px]">

        {/* SECTION HEADER */}

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-8 text-center md:mb-10"
        >
          <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl md:text-5xl lg:text-6xl">
            Our Innovative{" "}
            <span className="text-[#7DDA58]">Products</span>
          </h2>

          <p className="mx-auto max-w-3xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
            Discover our advanced GPS tracking technology designed
            to improve vehicle security, simplify fleet management,
            and make every journey smarter.
          </p>
        </motion.div>

        {/* PRODUCTS GRID */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 xl:gap-7">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
