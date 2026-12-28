"use client";

import { useEffect } from "react";

export default function ScrollToTarget() {
  useEffect(() => {
    try {
      const target = sessionStorage.getItem("homeTarget");
      if (target) {
        requestAnimationFrame(() => {
          const el = document.getElementById(target);
          if (el) {
            const header = document.querySelector("header");
            const headerHeight = header?.getBoundingClientRect().height ?? 76;
            const offset = target === "faq" ? 56 : -12;
            const top =
              el.getBoundingClientRect().top + window.scrollY - headerHeight + offset;
            window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
          }
          sessionStorage.removeItem("homeTarget");
        });
      }
    } catch {
      // ignore sessionStorage errors
    }
  }, []);

  return null;
}
