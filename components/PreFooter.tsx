"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function PreFooter() {
  const router = useRouter();
  const { isLoggedIn, userName, login } = useCart();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* Sign In / Recommendations Section */}
      <div className="relative isolate overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-[#F8FBFA] via-white to-[#EAF7F1]/50 text-[#172B3A] px-4 py-12 2xl:px-16 text-center">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-[#7DDA58]/10 blur-[90px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-56 w-56 rounded-full bg-emerald-200/30 blur-[90px]" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(23,43,58,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(23,43,58,0.5) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-sm rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-[0_12px_36px_rgba(15,23,42,0.06)] backdrop-blur-sm space-y-4">
          <button
            type="button"
            onClick={scrollToTop}
            className="text-sm font-semibold text-slate-600 hover:text-[#7DDA58] transition-colors"
          >
            Back to top
          </button>
          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => router.push("/cart")}
              className="w-full bg-[#7DDA58] hover:bg-[#066d52] text-white py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#7DDA58]/20 transition-all active:scale-95"
            >
              View Bag ({userName})
            </button>
          ) : (
            <button
              type="button"
              onClick={() => login("Rahul S.")}
              className="w-full bg-[#7DDA58] hover:bg-[#066d52] text-white py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#7DDA58]/20 transition-all active:scale-95"
            >
              Sign in
            </button>
          )}
          <p className="text-xs text-slate-500">
            New customer?{" "}
            <Link href="/register" className="text-[#7DDA58] font-semibold hover:underline">
              Start here.
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
