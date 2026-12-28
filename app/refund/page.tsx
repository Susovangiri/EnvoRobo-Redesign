"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function RefundPolicyPage() {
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
            Refund & Return Policy
          </h1>
          <p className="text-slate-600">Last updated: October 8, 2025</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-14">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-10 md:p-12">
        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">1. Cancellation Policy</h2>
          <p className="text-slate-600 leading-relaxed">
            Orders can be cancelled before they are dispatched. Once the product
            is shipped, cancellation is not possible. To cancel your order,
            please contact our support team at support@envorobo.com with your
            Order ID. Refund for cancelled orders will be processed within 5-7
            working days to the original payment method.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">
            2. 7-Day Replacement Policy
          </h2>
          <p className="text-slate-600 leading-relaxed">
            We offer a 7-day easy replacement policy for all our GPS trackers.
            If the product has a manufacturing defect or is not working as
            specified, you can request a replacement within 7 days of delivery.
            The product must be returned in its original packaging with all
            accessories and the invoice.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">3. Non-Returnable Items</h2>
          <p className="text-slate-600 leading-relaxed">
            Please note that returns or replacements are not applicable for
            products that show signs of physical damage, water damage (unless
            specified as waterproof), or unauthorized tampering. Subscription
            charges for SIM cards and software platforms are non-refundable once
            activated.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">4. Refund Process</h2>
          <p className="text-slate-600 leading-relaxed">
            In cases where a refund is approved (e.g., cancellation before
            shipping), the amount will be credited back to your original payment
            source within 7-10 business days. We do not provide cash refunds.
            For any delay in refunds, please contact your bank with the
            transaction details provided by our support team.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl mb-6 text-[#172B3A] font-bold">
            5. How to Request a Return
          </h2>
          <p className="text-slate-600 leading-relaxed">
            To initiate a return or replacement, please email us at
            support@envorobo.com with your order details and a clear video/photo
            of the issue. Our technical team will first try to resolve the issue
            remotely. If a physical return is required, we will arrange a
            reverse pickup or guide you on the shipping process.
          </p>
        </section>
      </div>

      </div>

      <CTASection
        title="Ready to Secure Your Vehicle?"
        description="Explore our range of professional GPS trackers designed for reliability."
        primaryText="Shop Products"
        primaryHref="/#products"
        secondaryText="Contact Support"
        onSecondaryClick={() => router.push("/contact")}
      />

      <Footer />
    </div>
  );
}
