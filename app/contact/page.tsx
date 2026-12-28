
"use client";

import ContactFrom from "@/components/ContactForm";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

const branches = [
  {
    name: "Raghunathganj Office (Murshidabad)",
    address: [
      "Shamshanghat Road, Sujapur Road,",
      "Raghunathganj, Murshidabad, West Bengal 742225",
    ],
    link: "https://maps.app.goo.gl/jsLoRR1Q4KqTSE5RA",
  },
  {
    name: "Raipur Office (Chhattisgarh)",
    address: [
      "EDGE Commercial, Opposite Viswabharti Arena, Mowa,",
      "Raipur, Chhattisgarh 492007",
    ],
    link: "https://www.google.com/maps/search/?api=1&query=EDGE+Commercial+Mowa+Raipur+Chhattisgarh+492007",
  },
];

export default function Contact() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* CONTACT HERO AND INFORMATION */}
      <ContactSection />

      {/* CONTACT FORM */}
      <ContactFrom />

      {/* OUR BRANCHES */}
      <section className="bg-gradient-to-b from-white via-[#F8FBFA] to-[#EAF7F1]/50 px-4 py-12 text-[#172B3A] sm:px-6 md:px-8 md:py-16 2xl:px-16">
        <div className="mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 text-center md:mb-12"
          >
            <h2 className="mb-4 text-3xl font-bold text-[#172B3A] md:text-4xl">
              Our Branches
            </h2>

            <p className="text-base text-slate-600 md:text-lg">
              Visit us at any of our convenient locations
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {branches.map((branch, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 hover:border-[#7DDA58]/40 hover:shadow-[0_16px_36px_rgba(7,135,101,0.10)] sm:p-6 md:text-left"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1 + 0.2,
                  }}
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF7F1] transition-colors duration-300 group-hover:bg-[#7DDA58]"
                >
                  <MapPin className="h-6 w-6 text-[#7DDA58] transition-colors duration-300 group-hover:text-white" />
                </motion.div>

                <h3 className="mb-3 flex items-center justify-center gap-2 text-lg font-bold text-[#172B3A] sm:text-xl md:justify-start">
                  {branch.name}
                </h3>

                <div className="mb-5 space-y-1 text-sm leading-relaxed text-slate-600">
                  {branch.address.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>

                <a
                  href={branch.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DDA58] transition-colors hover:text-[#066d52]"
                >
                  Get directions
                  <span aria-hidden="true">→</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection
        title="Need More Assistance?"
        description="Explore our industry solutions or return to the homepage."
        primaryText="Back to Home"
        primaryHref="/"
        secondaryText="View Solutions"
        onSecondaryClick={() => router.push("/solutions")}
      />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
