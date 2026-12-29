"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import PillNav from "./PillNav";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import {
  Menu,
  ShoppingCart,
  UserRound,
  LogOut,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/#products", section: "products" },
  { name: "Solutions", href: "/solutions" },
  { name: "Features", href: "/features" },
  { name: "About Us", href: "/about" },
  { name: "FAQ", href: "/#faq", section: "faq" },
  { name: "Blogs", href: "/blogs" },
  { name: "Contact", href: "/contact" },
];

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.envorobo.mobile";

const APP_STORE_URL = "https://apps.apple.com/in/app/envorobo/id6749267119";

// GOOGLE PLAY ICON

const GooglePlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
    <path d="M3 20.5V3.5c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85C3.34 21.6 3 21.09 3 20.5ZM16.81 15.12 6.05 21.34l8.49-8.49 2.27 2.27Zm3.35-4.31L17.89 9.5 15.39 12l2.5 2.5 2.29-1.32c.32-.28.57-.68.57-1.18 0-.5-.25-.92-.59-1.19ZM6.05 2.66l10.76 6.22-2.27 2.27L6.05 2.66Z" />
  </svg>
);

// APPLE ICON

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83ZM13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11Z" />
  </svg>
);

export default function Header() {
  const { totalCount, isLoggedIn, userName, login, logout } = useCart();

  const router = useRouter();
  const pathname = usePathname();

  const [activeSection, setActiveSection] = useState("");
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const isHome = pathname === "/";

  // ----------------------------------
  // SMOOTH SECTION SCROLL
  // ----------------------------------

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);

    if (!element) return;

    const header = document.querySelector("header");
    const headerHeight = header?.getBoundingClientRect().height ?? 0;

    const offset =
      id === "faq"
        ? window.innerWidth < 1024
          ? -12
          : 56
        : id === "products" && window.innerWidth < 1024
          ? 16
          : -12;
    const targetPosition =
      element.getBoundingClientRect().top +
      window.scrollY -
      headerHeight +
      offset;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "instant",
    });
  };

  // ----------------------------------
  // NAVIGATION
  // ----------------------------------

  const navigateOrScroll = (id: string) => {
    if (pathname === "/") {
      scrollToSection(id);
    } else {
      try {
        sessionStorage.setItem("homeTarget", id);
      } catch {
        // Ignore storage errors.
      }

      router.push("/");
    }
  };

  // ----------------------------------
  // SCROLL AFTER ROUTE CHANGE
  // ----------------------------------

  useEffect(() => {
    if (pathname !== "/") return;

    let attempts = 0;
    let frameId = 0;

    const findAndScroll = () => {
      let target: string | null = null;

      try {
        target = sessionStorage.getItem("homeTarget");
      } catch {
        return;
      }

      if (!target) return;

      const element = document.getElementById(target);

      if (element) {
        scrollToSection(target);

        try {
          sessionStorage.removeItem("homeTarget");
        } catch {
          // Ignore storage errors.
        }

        return;
      }

      attempts += 1;

      if (attempts < 30) {
        frameId = requestAnimationFrame(findAndScroll);
      }
    };

    frameId = requestAnimationFrame(findAndScroll);

    return () => cancelAnimationFrame(frameId);
  }, [pathname]);

  // ----------------------------------
  // ACTIVE SECTION DETECTION
  // ----------------------------------

  useEffect(() => {
    if (!isHome) return;

    const sections = ["products", "faq"];

    const handleScroll = () => {
      let current = "";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.getBoundingClientRect().top <= 170) {
          current = id;
        }
      });

      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isHome]);

  // ----------------------------------
  // ACTIVE NAVIGATION ITEM
  // ----------------------------------

  const isActive = (item: (typeof navigation)[number]) => {
    if (item.section) {
      return isHome && activeSection === item.section;
    }

    if (item.href === "/") {
      return isHome && !activeSection;
    }

    return pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  // ----------------------------------
  // DESKTOP NAV STYLE
  // ----------------------------------

  const navClass = (active: boolean) =>
    `group relative isolate flex items-center justify-center
    whitespace-nowrap rounded-xl px-2.5 xl:px-3 py-2.5
    text-[12px] xl:text-sm font-semibold
    transition-colors duration-300 ease-out
    focus-visible:outline-none
    focus-visible:ring-2 focus-visible:ring-[#7DDA58]/40
    focus-visible:ring-offset-2
    ${
      active
        ? "bg-[#EAF7F1] text-[#7DDA58]"
        : "text-slate-600 hover:bg-[#F0F9F5] hover:text-[#7DDA58] active:bg-[#EAF7F1]"
    }`;

  // ----------------------------------
  // MOBILE NAV STYLE
  // ----------------------------------

  const mobileNavClass = (active: boolean) =>
    `group flex w-full items-center justify-between
    rounded-xl px-4 py-3.5 text-sm font-semibold
    transition-colors duration-300 ease-out
    ${
      active
        ? "bg-[#EAF7F1] text-[#7DDA58]"
        : "text-slate-700 hover:bg-[#F0F9F5] hover:text-[#7DDA58] active:bg-[#EAF7F1]"
    }`;

  // ----------------------------------
  // NAV LINK CONTENT
  // ----------------------------------

  const navContent = (item: (typeof navigation)[number], active: boolean) => (
    <>
      <span className="relative z-10">{item.name}</span>

      <span
        className={`
          absolute bottom-[5px] left-3 right-3
          h-[2px] origin-left rounded-full
          bg-[#7DDA58]
          transition-transform duration-300
          ease-[cubic-bezier(0.22,1,0.36,1)]
          ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}
        `}
      />
    </>
  );

  // ----------------------------------
  // APP DOWNLOAD BUTTON STYLE
  // ----------------------------------

  const appButtonClass = `
    group inline-flex shrink-0 items-center gap-1.5
    rounded-lg border border-slate-200
    bg-white px-2.5 xl:px-3 py-2
    text-[10px] xl:text-[11px] font-semibold text-slate-700
    transition-all duration-300 ease-out
    hover:border-[#7DDA58]/30
    hover:bg-[#EAF7F1]
    hover:text-[#7DDA58]
    active:scale-[0.98]
  `;

  return (
    <header
      className="
        fixed left-0 right-0 top-0 z-[100] w-full
        border-b border-slate-200/80
        bg-white
        shadow-[0_2px_16px_rgba(15,23,42,0.04)]
      "
    >
      {/* MAIN NAVBAR */}

      <div
        className="
          mx-auto flex h-[76px] max-w-[1440px]
          items-center justify-between gap-3
          px-4 sm:px-6 xl:px-12
        "
      >
        {/* LOGO */}

        <Link
          href="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "instant" });
            }
            setMobileOpen(false);
          }}
          className="group flex w-fit shrink-0 flex-col items-center justify-center bg-white"
        >
          <Image
            src="/logo/text-logo.png"
            alt="EnvoRobo Logo"
            width={180}
            height={44}
            priority
            style={{ height: "auto" }}
            className="
              h-auto w-[177px] object-contain brightness-110 contrast-105
              transition-transform duration-300 ease-out
              group-hover:scale-[1.02]
              sm:w-[192px]
            "
          />
          <span className="mt-0.5 block w-full text-center text-[9px] font-semibold uppercase tracking-[0.08em] text-blue-400 sm:text-[10px]">
            The Revolution of Innovation
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center lg:flex">
          <PillNav
            items={navigation.map((item) => ({
              label: item.name,
              href: item.section ? undefined : item.href,
              section: item.section,
            }))}
            activeHref={
              !mounted
                ? "/"
                : navigation.find((item) => isActive(item))?.section
                  ? undefined
                  : navigation.find((item) => isActive(item))?.href
            }
            linkComponent={Link}
            theme="light"
            layout="split"
            size="sm"
            surface="none"
            itemStyle="plain"
            hoverEffect="fill"
            indicator="dot"
            highlightColor="#7DDA58"
            highlightTextColor="#ffffff"
            textColor="#172B3A"
            collapse="never"
            onItemClick={(item) => {
              if (item.section) {
                navigateOrScroll(item.section);
              } else if (item.href === "/" && isHome) {
                window.scrollTo({ top: 0, behavior: "instant" });
              }
            }}
          />
        </div>

        {/* DESKTOP ACTIONS */}

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {/* GOOGLE PLAY */}

          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download EnvoRobo on Google Play"
            className={appButtonClass}
          >
            <GooglePlayIcon />
            <span className="hidden xl:inline">Play Store</span>
            <span className="xl:hidden">Play</span>
            <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          {/* APP STORE */}

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download EnvoRobo on Apple App Store"
            className={appButtonClass}
          >
            <AppleIcon />
            <span className="hidden xl:inline">App Store</span>
            <span className="xl:hidden">App</span>
            <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          {/* CART */}

          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="
              relative flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl text-slate-600
              transition-colors duration-300 ease-out
              hover:bg-[#EAF7F1] hover:text-[#7DDA58]
              active:bg-[#DDF2E8]
            "
          >
            <ShoppingCart className="h-[19px] w-[19px]" />

            {totalCount > 0 && (
              <span
                className="
                  absolute -right-1 -top-1
                  flex h-5 min-w-5 items-center justify-center
                  rounded-full bg-[#7DDA58] px-1
                  text-[10px] font-bold text-white ring-2 ring-white
                "
              >
                {totalCount}
              </span>
            )}
          </Link>

          {/* ACCOUNT */}

          <div
            className="relative"
            onMouseEnter={() => setAccountOpen(true)}
            onMouseLeave={() => setAccountOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAccountOpen(!accountOpen)}
              aria-expanded={accountOpen}
              className="
                flex items-center gap-1.5 rounded-xl
                border border-slate-200 px-2.5 py-2
                transition-colors duration-300 ease-out
                hover:border-[#7DDA58]/30 hover:bg-[#F7FAF8]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#7DDA58]/40
              "
            >
              <UserRound className="h-[17px] w-[17px] text-[#7DDA58]" />

              <span className="max-w-[65px] truncate text-xs font-semibold text-slate-700">
                {isLoggedIn ? userName : "Account"}
              </span>

              <ChevronDown
                className={`
                  h-3.5 w-3.5 text-slate-400
                  transition-transform duration-300 ease-out
                  ${accountOpen ? "rotate-180" : "rotate-0"}
                `}
              />
            </button>

            {accountOpen && (
              <div
                className="
                  absolute right-0 top-full z-50
                  w-60 pt-3
                  animate-in fade-in slide-in-from-top-2 duration-200
                "
              >
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  <div className="border-b border-slate-100 bg-slate-50 p-4">
                    <p className="text-sm font-bold text-slate-900">
                      {isLoggedIn
                        ? `Hello, ${userName}`
                        : "Welcome to EnvoRobo"}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Manage your EnvoRobo account.
                    </p>
                  </div>

                  {!isLoggedIn ? (
                    <div className="p-3">
                      <button
                        onClick={() => {
                          login("Rahul S.");
                          setAccountOpen(false);
                        }}
                        className="
                          w-full rounded-lg bg-[#7DDA58]
                          py-2.5 text-sm font-bold text-white
                          transition-colors duration-300 ease-out
                          hover:bg-[#066D51]
                          active:bg-[#055B44]
                        "
                      >
                        Sign In
                      </button>

                      <p className="mt-3 text-center text-xs text-slate-500">
                        New customer?{" "}
                        <Link
                          href="/register"
                          className="font-bold text-[#7DDA58] transition-colors duration-300 hover:text-[#066D51]"
                        >
                          Register
                        </Link>
                      </p>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        logout();
                        setAccountOpen(false);
                      }}
                      className="
                        flex w-full items-center gap-2
                        px-4 py-3 text-sm font-semibold
                        text-red-500 transition-colors duration-300
                        hover:bg-red-50
                      "
                    >
                      <LogOut className="h-4 w-4" />
                      Sign Out
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE ACTIONS */}

        <div className="flex items-center gap-2 lg:hidden">
          {/* MOBILE CART */}

          <Link
            href="/cart"
            aria-label="Cart"
            className="
              relative flex h-10 w-10 items-center justify-center
              rounded-xl text-slate-700
              transition-colors duration-300
              hover:bg-[#EAF7F1] hover:text-[#7DDA58]
              active:bg-[#DDF2E8]
            "
          >
            <ShoppingCart className="h-5 w-5" />

            {totalCount > 0 && (
              <span
                className="
                  absolute right-0 top-0
                  flex h-4 min-w-4 items-center justify-center
                  rounded-full bg-[#7DDA58] px-1
                  text-[9px] font-bold text-white
                "
              >
                {totalCount}
              </span>
            )}
          </Link>

          {/* MOBILE MENU */}

          {mounted ? (
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="
                  h-10 w-10 rounded-xl
                  border-slate-200 bg-white text-slate-700
                  transition-colors duration-300 ease-out
                  hover:border-[#7DDA58] hover:bg-[#EAF7F1]
                  hover:text-[#7DDA58]
                  active:bg-[#DDF2E8]
                "
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="
                w-[320px] max-w-[88vw]
                overflow-y-auto border-slate-200
                bg-white p-5 sm:w-[370px]
              "
              >
                {/* MOBILE LOGO */}

                <div className="mb-6 border-b border-slate-100 pb-5">
                  <SheetTitle className="sr-only">
                    EnvoRobo Navigation
                  </SheetTitle>

                  <Image
                    src="/logo/EnvoRobo Innovation Logo.png"
                    alt="EnvoRobo"
                    width={180}
                    height={48}
                    className="h-9 w-auto object-contain"
                  />

                  <p className="mt-1 text-[9px] font-semibold uppercase tracking-widest text-slate-500">
                    The Revolution of Innovation
                  </p>
                </div>

                {/* MOBILE USER */}

                <div className="mb-5 flex items-center gap-3 rounded-2xl border border-[#7DDA58]/10 bg-[#F0F9F5] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#7DDA58]">
                    <UserRound className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Welcome,</p>

                    <p className="text-sm font-bold text-slate-900">
                      {isLoggedIn ? userName : "Guest User"}
                    </p>
                  </div>
                </div>

                {/* MOBILE NAVIGATION */}

                <nav className="flex flex-col gap-1.5">
                  {navigation.map((item) => (
                    <SheetClose asChild key={item.name}>
                      {item.section ? (
                        <button
                          onClick={() => {
                            navigateOrScroll(item.section!);
                            setMobileOpen(false);
                          }}
                          className={mobileNavClass(isActive(item))}
                        >
                          {item.name}

                          <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={(e) => {
                            if (item.href === "/" && isHome) {
                              e.preventDefault();
                              window.scrollTo({ top: 0, behavior: "instant" });
                            }
                            setMobileOpen(false);
                          }}
                          className={mobileNavClass(isActive(item))}
                        >
                          {item.name}

                          <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                        </Link>
                      )}
                    </SheetClose>
                  ))}
                </nav>

                {/* MOBILE AUTH */}

                <div className="mt-6">
                  {isLoggedIn ? (
                    <SheetClose asChild>
                      <button
                        onClick={logout}
                        className="
                        flex w-full items-center justify-center gap-2
                        rounded-xl border border-red-100 bg-red-50
                        py-3 text-sm font-bold text-red-500
                        transition-colors duration-300
                        hover:bg-red-100
                      "
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </SheetClose>
                  ) : (
                    <div className="space-y-3">
                      <SheetClose asChild>
                        <button
                          onClick={() => login("Rahul S.")}
                          className="
                          w-full rounded-xl bg-[#7DDA58]
                          py-3 text-sm font-bold text-white
                          transition-colors duration-300
                          hover:bg-[#066D51]
                          active:bg-[#055B44]
                        "
                        >
                          Sign In
                        </button>
                      </SheetClose>

                      <p className="text-center text-xs text-slate-500">
                        New customer?{" "}
                        <Link
                          href="/register"
                          onClick={() => setMobileOpen(false)}
                          className="font-semibold text-[#7DDA58] hover:underline"
                        >
                          Register
                        </Link>
                      </p>
                    </div>
                  )}
                </div>

                {/* MOBILE APP DOWNLOAD */}

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Download Our App
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={GOOGLE_PLAY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download on Google Play"
                      className="
                      flex items-center justify-center gap-2
                      rounded-xl border border-slate-200 py-3
                      text-xs font-semibold text-slate-700
                      transition-all duration-300
                      hover:border-[#7DDA58]/30 hover:bg-[#F0F9F5]
                      hover:text-[#7DDA58]
                    "
                    >
                      <GooglePlayIcon />
                      Play Store
                    </a>

                    <a
                      href={APP_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download on App Store"
                      className="
                      flex items-center justify-center gap-2
                      rounded-xl border border-slate-200 py-3
                      text-xs font-semibold text-slate-700
                      transition-all duration-300
                      hover:border-[#7DDA58]/30 hover:bg-[#F0F9F5]
                      hover:text-[#7DDA58]
                    "
                    >
                      <AppleIcon />
                      App Store
                    </a>
                  </div>
                </div>

                {/* MOBILE HELP */}

                <div className="mt-5 text-center">
                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="text-xs font-semibold text-slate-500 transition-colors hover:text-[#7DDA58]"
                  >
                    Need Help? Contact Us
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          ) : (
            <Button
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
              className="
                h-10 w-10 rounded-xl
                border-slate-200 bg-white text-slate-700
              "
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
