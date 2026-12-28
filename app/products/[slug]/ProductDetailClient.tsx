"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PreFooter from "@/components/PreFooter";
import LocationModal from "@/components/LocationModal";
import CartNotification from "@/components/CartNotification";
import CheckoutModal from "@/components/CheckoutModal";
import Image from "next/image";
import {
  Star,
  Truck,
  ShieldCheck,
  CheckCircle,
  ShoppingCart,
  Zap,
  Box,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Product } from "@/lib/products";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [showFullSpecs, setShowFullSpecs] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);
  const [resetting, setResetting] = useState(false);
  const [userLocation, setUserLocation] = useState("Detecting...");
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isCartNotifyVisible, setIsCartNotifyVisible] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [notifyRequested, setNotifyRequested] = useState(false);
  const imageIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const detectLocation = async () => {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            try {
              const { latitude, longitude } = position.coords;
              const res = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
              );
              const data = await res.json();
              const city = data.address.city || data.address.town || data.address.state || "Unknown";
              const postcode = data.address.postcode || "";
              setUserLocation(`${city}${postcode ? ` - ${postcode}` : ""}`);
            } catch {
              setUserLocation("New Delhi - 110001");
            }
          },
          () => setUserLocation("New Delhi - 110001")
        );
      } else {
        setUserLocation("New Delhi - 110001");
      }
    };
    detectLocation();
  }, []);

  const handleCloseNotify = useCallback(() => {
    setIsCartNotifyVisible(false);
  }, []);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    });
    setIsCartNotifyVisible(true);
  };

  const handleBuyNow = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: 1,
    });
    router.push("/cart");
  };

  const productImages = product.images;
  const numImages = productImages.length;
  const extendedImages = [...productImages, productImages[0]];

  useEffect(() => {
    if (numImages <= 1 || !autoScroll) return;

    imageIntervalRef.current = setInterval(() => {
      setCurrentImageIndex((prev) => {
        if (prev === numImages - 1) {
          return numImages;
        }
        return prev + 1;
      });
    }, 3000);

    return () => {
      if (imageIntervalRef.current) {
        clearInterval(imageIntervalRef.current);
      }
    };
  }, [numImages, autoScroll]);

  useEffect(() => {
    if (currentImageIndex === numImages && numImages > 0) {
      let rafId = 0;
      const snapTimer = setTimeout(() => {
        setResetting(true);
        setCurrentImageIndex(0);
        rafId = requestAnimationFrame(() => {
          setResetting(false);
        });
      }, 500);
      return () => {
        clearTimeout(snapTimer);
        cancelAnimationFrame(rafId);
      };
    }
  }, [currentImageIndex, numImages]);

  const goToSlide = (index: number) => {
    setAutoScroll(false);
    setCurrentImageIndex(index);
  };

  const handlePrev = () => {
    setAutoScroll(false);
    setCurrentImageIndex((prev) => (prev <= 0 ? numImages - 1 : prev - 1));
  };

  const handleNext = () => {
    setAutoScroll(false);
    setCurrentImageIndex((prev) => (prev >= numImages - 1 ? 0 : prev + 1));
  };

  const activeIndex = currentImageIndex % numImages;

  useEffect(() => {
    const selectors = ["header", "#header", ".header", ".site-header", "#main-header"];
    const findHeader = (): HTMLElement | null => {
      for (const sel of selectors) {
        const el = document.querySelector(sel);
        if (el) return el as HTMLElement;
      }
      return null;
    };

    const setHeaderHeight = () => {
      const header = findHeader();
      const height = header ? header.getBoundingClientRect().height : 64;
      document.documentElement.style.setProperty("--header-height", `${height}px`);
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
    <>
      <div id="top" className="min-h-screen bg-white text-[#172B3A]">
        <Header />
        <section className="bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1]/50 text-[#172B3A] pt-3 sm:pt-6 lg:pt-10 pb-12 px-5 sm:px-8 lg:px-12">
          <div className="2xl:max-w-416 mx-auto">
            <div className="grid md:grid-cols-2 gap-12 2xl:gap-24 items-start">
              {/* Product Image Carousel */}
              <div className="self-start">
                <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_12px_36px_rgba(15,23,42,0.05)]">
                  {numImages > 1 && (
                    <>
                      <button
                        onClick={handlePrev}
                        type="button"
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] opacity-100 shadow-md transition-all duration-300 hover:bg-[#7DDA58] hover:text-white md:opacity-0 md:group-hover:opacity-100"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={handleNext}
                        type="button"
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#172B3A] opacity-100 shadow-md transition-all duration-300 hover:bg-[#7DDA58] hover:text-white md:opacity-0 md:group-hover:opacity-100"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <div
                    className="relative w-full h-[280px] sm:h-[380px] md:h-[min(60vh,500px)] flex"
                    style={{
                      transform: `translateX(-${currentImageIndex * 100}%)`,
                      transition: resetting ? "none" : "transform 0.5s ease-in-out",
                    }}
                  >
                    {extendedImages.map((src, index) => (
                      <div key={`slide-${index}`} className="w-full h-full flex-shrink-0 relative">
                        <Image
                          src={src}
                          alt={`${product.name} image ${index + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          priority={index === 0}
                          className="object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {/* Thumbnails */}
                {productImages.length > 1 && (
                  <div
                    className="flex gap-3 justify-center mt-6 overflow-x-auto pb-2 custom-scrollbar"
                    role="tablist"
                  >
                    {productImages.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => goToSlide(i)}
                        className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl border-2 transition-all duration-300 overflow-hidden ${i === activeIndex
                            ? "border-[#7DDA58] scale-105 shadow-sm"
                            : "border-slate-200 hover:border-slate-300 opacity-75 hover:opacity-100"
                          }`}
                        role="tab"
                        aria-selected={i === activeIndex}
                      >
                        <Image src={src} alt={`Thumbnail ${i + 1}`} fill className="object-contain p-1 bg-slate-50 rounded" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="space-y-6 md:pr-4">
                <h1 className="text-3xl font-bold text-[#172B3A] mb-2">
                  {product.name}{" "}
                  {product.subtitle && (
                    <span className="text-slate-500 text-sm">{product.subtitle}</span>
                  )}
                  {product.bestseller && (
                    <span className="bg-[#EAF7F1] text-[#7DDA58] text-xs font-bold px-2.5 py-0.5 rounded-full ml-2">
                      BESTSELLER
                    </span>
                  )}
                </h1>

                <div className="flex items-center gap-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm text-[#7DDA58] font-medium">
                    {product.ratingsCount.toLocaleString()} Ratings
                  </span>
                  <span className="text-slate-300">|</span>
                  <span className="text-sm text-slate-500">
                    {product.answeredQuestions}+ Answered Questions
                  </span>
                </div>

                <p className="text-slate-600 leading-relaxed">{product.description}</p>

                <div className="flex flex-wrap items-center gap-6 py-2 mb-2">
                  <div className="flex flex-col">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-4xl font-bold text-[#172B3A]">
                        ₹{product.price.toLocaleString()}
                      </span>
                      <span className="text-slate-400 line-through text-lg">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                      <span className="text-[#7DDA58] bg-[#EAF7F1] px-2.5 py-0.5 rounded-full text-xs font-bold">{product.discount}</span>
                    </div>
                    <p className="text-slate-500 text-xs italic mt-1">Inclusive of all taxes</p>
                  </div>
                </div>

                {/* Delivery Info */}
                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm space-y-3 mb-2">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#7DDA58]" />
                    <div className="flex-1">
                      <p className="text-xs text-slate-500">
                        Deliver to <span className="text-[#172B3A] font-semibold">{userLocation}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => setIsLocationModalOpen(true)}
                      className="text-xs font-semibold text-[#7DDA58] hover:underline"
                    >
                      Change
                    </button>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 py-4 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#7DDA58]" />
                    <span className="text-[10px] text-slate-600 uppercase tracking-wider font-bold">
                      FREE Delivery
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#7DDA58]" />
                    <span className="text-[10px] text-slate-600 uppercase tracking-wider font-bold">
                      1 Year Warranty
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Box className="w-5 h-5 text-[#7DDA58]" />
                    <span className="text-[10px] text-slate-600 uppercase tracking-wider font-bold">
                      7 Days Replacement
                    </span>
                  </div>
                </div>

                <div className="py-2 flex flex-col sm:flex-row gap-4 mb-2">
                  {product.status === "in-stock" ? (
                    <>
                      <button
                        onClick={handleAddToCart}
                        className="flex-1 px-8 py-4 rounded-xl bg-[#172B3A] text-white font-bold hover:bg-[#0f1f2b] transition-all flex items-center justify-center gap-2 shadow-sm"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        ADD TO CART
                      </button>
                      <button
                        onClick={handleBuyNow}
                        className="flex-1 px-8 py-4 rounded-xl bg-[#7DDA58] text-white font-bold hover:bg-[#066d52] transition-all flex items-center justify-center gap-2 shadow-md shadow-[#7DDA58]/20"
                      >
                        <Zap className="w-5 h-5" />
                        BUY NOW
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        disabled
                        className="flex-1 px-8 py-4 rounded-xl bg-red-50 text-red-600 border border-red-200 font-bold cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        OUT OF STOCK
                      </button>
                      <button
                        type="button"
                        onClick={() => setNotifyRequested(true)}
                        className="flex-1 px-8 py-4 rounded-xl bg-slate-100 text-[#172B3A] font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                      >
                        {notifyRequested ? "WE'LL NOTIFY YOU ✓" : "NOTIFY ME"}
                      </button>
                    </>
                  )}
                </div>

                <section className="bg-white rounded-3xl p-6 mt-8 border border-slate-200/80 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-[#172B3A] uppercase tracking-wider">
                      Product Specifications
                    </h2>
                    <a href="#top" className="text-xs text-[#7DDA58] hover:underline uppercase font-bold">
                      Top ↑
                    </a>
                  </div>

                  {/* Highlights */}
                  <div className="mb-8">
                    <h3 className="text-sm font-bold text-[#7DDA58] uppercase mb-4 border-b border-slate-200 pb-2">
                      Key Highlights
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 text-sm text-slate-700">
                      {product.highlights.map((h, i) => (
                        <div key={i} className="flex justify-between py-1 border-b border-slate-100">
                          <span className="font-medium text-slate-500">{h.label}</span>
                          <span className="font-medium text-[#172B3A]">{h.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Specs */}
                  {product.specs.map((cat, i) => (
                    <div key={i} className="mb-8">
                      <h3 className="text-sm font-bold text-[#7DDA58] uppercase mb-4 border-b border-slate-200 pb-2">
                        {cat.category}
                      </h3>
                      <div className="grid grid-cols-1 gap-y-2 text-sm text-slate-700">
                        {cat.items.map((item, j) => {
                          if (!showFullSpecs && j > 2) return null;
                          return (
                            <div key={j} className="flex justify-between py-1 border-b border-slate-100">
                              <span className="font-medium text-slate-500">{item.label}</span>
                              <span className="font-medium text-[#172B3A]">{item.value}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Package Contents */}
                  <div className="mb-6">
                    <h3 className="text-sm font-bold text-[#7DDA58] uppercase mb-4 border-b border-slate-200 pb-2">
                      In The Box
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{product.inTheBox}</p>
                  </div>

                  {product.specs.some(c => c.items.length > 3) && (
                    <button
                      onClick={() => setShowFullSpecs(!showFullSpecs)}
                      className="w-full py-3 mt-4 rounded-xl text-xs font-bold text-[#7DDA58] border border-[#7DDA58]/30 hover:bg-[#EAF7F1] transition-all uppercase tracking-widest"
                    >
                      {showFullSpecs ? "Show Less Details" : "Show Full Specifications"}
                    </button>
                  )}
                </section>

                {/* Customer Reviews Section */}
                <div className="mt-12 space-y-8">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <h2 className="text-2xl font-bold text-[#172B3A]">Customer Reviews</h2>
                    <Link href="/review" className="text-[#7DDA58] text-sm font-semibold hover:underline">
                      Write a review
                    </Link>
                  </div>

                  <div className="grid md:grid-cols-3 gap-8">
                    {/* Rating Overview */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-4xl font-bold text-[#172B3A]">
                        4.8 <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                      </div>
                      <p className="text-sm text-slate-500">
                        Based on {product.ratingsCount.toLocaleString()} reviews
                      </p>
                      <div className="space-y-2">
                        {[5, 4, 3, 2, 1].map((star) => (
                          <div key={star} className="flex items-center gap-2">
                            <span className="text-xs text-slate-500 w-4">{star}</span>
                            <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-amber-400 rounded-full"
                                style={{
                                  width: `${star === 5 ? 85 : star === 4 ? 10 : 2}%`,
                                }}
                              />
                            </div>
                            <span className="text-xs text-slate-500 w-8">
                              {star === 5 ? "85%" : star === 4 ? "10%" : "2%"}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Review List */}
                    <div className="md:col-span-2 space-y-6">
                      {product.reviews.map((review, i) => (
                        <div key={i} className="border-b border-slate-200 pb-6">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-full bg-[#7DDA58] text-white flex items-center justify-center text-xs font-bold">
                              {review.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[#172B3A]">{review.name}</p>
                              <div className="flex items-center gap-2">
                                <div className="flex text-amber-400">
                                  {[...Array(5)].map((_, j) => (
                                    <Star
                                      key={j}
                                      className={`w-3 h-3 ${j < review.rating ? "fill-current" : ""}`}
                                    />
                                  ))}
                                </div>
                                <span className="text-[10px] text-slate-400">{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">{review.text}</p>
                          {review.verified && (
                            <span className="text-[10px] text-[#7DDA58] font-bold flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Verified Purchase
                            </span>
                          )}
                        </div>
                      ))}
                      <Link
                        href="/review"
                        className="block text-center w-full py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
                      >
                        See all {product.ratingsCount.toLocaleString()} reviews
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <PreFooter />
        <Footer />

        <LocationModal
          isOpen={isLocationModalOpen}
          onClose={() => setIsLocationModalOpen(false)}
          onSelect={(loc) => setUserLocation(loc)}
          currentLocation={userLocation}
        />

        <CartNotification
          isVisible={isCartNotifyVisible}
          onClose={handleCloseNotify}
          productName={product.name}
        />

        <CheckoutModal
          isOpen={isCheckoutModalOpen}
          onClose={() => setIsCheckoutModalOpen(false)}
          product={{
            name: product.name,
            price: product.price,
            image: product.images[0],
          }}
        />

        <style jsx global>{`
          .custom-scrollbar {
            scrollbar-width: thin;
            scrollbar-color: #7DDA58 #f1f5f9;
          }
          .custom-scrollbar::-webkit-scrollbar {
            width: 6px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #7DDA58;
            border-radius: 3px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #066d52;
          }
          html {
            scroll-behavior: smooth;
          }
        `}</style>
      </div>
    </>
  );
}
