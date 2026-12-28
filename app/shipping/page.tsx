"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function ShippingPolicyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      {/* Site Header */}
      <Header />

      <section className="bg-gradient-to-b from-[#EAF7F1]/80 via-[#F8FBFA] to-white mx-auto px-4 pt-12 pb-10 border-b border-slate-200/80 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-0 max-w-3xl mx-auto"
        >
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 text-[#172B3A]">
            Shipping & Delivery
          </h1>
          <p className="text-slate-600">Last updated: October 8, 2025</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-14">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-10 md:p-12">
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">1. Shipping Partners</h2>
          <p className="text-slate-600 leading-relaxed">
            We partner with leading logistics providers like BlueDart,
            Delhivery, and Ecom Express to ensure safe and timely delivery of
            your GPS hardware.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">2. Delivery Timelines</h2>
          <p className="text-slate-600 leading-relaxed">
            Orders are typically processed within 24-48 hours. Estimated
            delivery time for Metro cities is 3-5 business days, and for Rest of
            India, it is 5-7 business days.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">3. Serviceable Areas</h2>
          <p className="text-slate-600 leading-relaxed">
            We deliver across 19,000+ pincodes in India. We currently only ship
            within India and do not support international shipping.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">4. Shipping Charges</h2>
          <p className="text-slate-600 leading-relaxed">
            We offer FREE SHIPPING on all orders above ₹999. For orders below
            this amount, a flat shipping fee of ₹99 will be applied at checkout.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">5. Package Security</h2>
          <p className="text-slate-600 leading-relaxed">
            All our shipments are insured and come with tamper-proof packaging.
            Please do not accept the package if the seal is broken or the box is
            visibly damaged.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">6. Order Tracking</h2>
          <p className="text-slate-600 leading-relaxed">
            Once your order is dispatched, you will receive a tracking link via
            SMS and Email. You can use this link to track the real-time status
            of your shipment on our logistics partner&apos;s website.
          </p>
        </section>
      </div>

      </div>

      <CTASection
        title="Need More Information?"
        description="If you have questions about our shipping process or need support with an existing delivery, please contact our support team."
        secondaryText="Go Home"
        onSecondaryClick={() => router.push("/")}
      />

      <Footer />
    </div>
  );
}
