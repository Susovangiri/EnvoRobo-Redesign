import Image from "next/image";
import Link from "next/link";
import { Youtube, Linkedin, Instagram } from "lucide-react";

const productLinks = [
  { name: "Robo X 6.0 Pro", href: "/products/robo-x-6.0-pro" },
  { name: "Roto Max Pro", href: "/products/roto-max-pro" },
  { name: "Robo X 6.0 Elite", href: "/products/robo-x-6.0-elite" },
  { name: "Roto Max Elite", href: "/products/roto-max-elite" },
  { name: "All Products", href: "/#products" },
];

const resourceLinks = [
  { name: "Solutions", href: "/solutions" },
  { name: "Features", href: "/features" },
  { name: "Blogs", href: "/blogs" },
  { name: "About Us", href: "/about" },
  { name: "FAQ", href: "/#faq" },
  { name: "Contact Us", href: "/contact" },
  { name: "Agent Login", href: "/agent-login" },
];

const legalLinks = [
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Refund & Return", href: "/refund" },
  { name: "Shipping Policy", href: "/shipping" },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#7DDA58] text-[#052e16]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 pt-12 pb-8 sm:px-8 lg:px-10 lg:pt-16">
        {/* TOP 4-COLUMN LINKS */}
        <div className="grid grid-cols-1 gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* PRODUCTS */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.14]">
            <div className="mb-4 rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#054d3a]">
              Products
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-[#052e16]">
              {productLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* RESOURCES */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.14]">
            <div className="mb-4 rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#054d3a]">
              Resources
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-[#052e16]">
              {resourceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* LEGAL */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.14]">
            <div className="mb-4 rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#054d3a]">
              Legal
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-[#052e16]">
              {legalLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT & APPS */}
          <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.14]">
            <div className="mb-4 rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#054d3a]">
              Connect
            </div>
            <ul className="space-y-2.5 text-sm font-medium text-[#052e16]">
              <li>
                <a
                  href="mailto:support@envorobo.com"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  support@envorobo.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@envorobo.com"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  info@envorobo.com
                </a>
              </li>
              <li>
                <a
                  href="tel:18008338255"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  1800 833 8255
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.envorobo.mobile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Google Play App
                </a>
              </li>
              <li>
                <a
                  href="https://apps.apple.com/in/app/envorobo/id6749267119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  App Store
                </a>
              </li>
              <li className="pt-1 text-xs font-medium leading-relaxed text-[#052e16]/90">
                18, Babindra Sarani, Terita Bazar, Poddar Court, near Tea Board of India, Kolkata, West Bengal 700001
              </li>
            </ul>
          </div>
        </div>

        {/* STATUS & SOCIAL BAR */}
        <div className="flex flex-col items-center justify-between gap-4 border-y border-[#052e16]/15 py-4 text-xs sm:flex-row">
          <div className="inline-flex items-center gap-2 font-semibold text-[#052e16]">
            <span className="h-2 w-2 rounded-full bg-[#052e16]" />
            All systems normal
          </div>

          <div className="flex items-center gap-5 font-semibold text-[#052e16]">
            <a
              href="https://www.youtube.com/@envorobo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Youtube className="h-4 w-4" />
              YouTube
            </a>
            <a
              href="https://www.linkedin.com/company/envorobo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://instagram.com/envorobo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>

        {/* GIANT BOTTOM BRAND LOGO + APP LOGO */}
        <div className="flex items-center justify-center gap-4 py-8 sm:gap-6 sm:py-10 lg:gap-8">
          <Image
            src="/logo/app-logo.png"
            alt="EnvoRobo App Logo"
            width={160}
            height={160}
            className="h-14 w-14 shrink-0 rounded-2xl object-contain sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-36 lg:w-36"
          />
          <span className="select-none text-[13vw] font-black leading-none tracking-tight text-white sm:text-[11vw] lg:text-[132px] xl:text-[156px]">
            EnvoRobo
          </span>
        </div>

        {/* COPYRIGHT */}
        <div className="flex items-center justify-center pt-2 text-center text-xs font-medium text-[#052e16]">
          <p>&copy; 2024 Ayka Engitech Private Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
