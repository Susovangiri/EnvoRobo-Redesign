"use client";

import { useEffect, useState } from "react";

import { MoveUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 240);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // run once in case user loads page scrolled down
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      aria-label="Back to top"
      title="Back to top"
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") handleClick();
      }}
      className={`fixed z-50 right-6 bottom-6 rounded-full p-3 shadow-lg bg-yellow-400 hover:bg-yellow-500 text-white focus:outline-none focus:ring-0 focus:ring-yellow-300 transition-all duration-200 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 pointer-events-none translate-y-4"
      }`}
    >
      <MoveUp className="w-5 h-5" />
    </button>
  );
}
