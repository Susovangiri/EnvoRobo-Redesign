"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function TermsOfUsePage() {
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
            Terms & Conditions
          </h1>
          <p className="text-slate-600">Effective Date: 30-03-2026</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-14">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-10 md:p-12">
        <section className="mb-12">
          <p className="text-slate-600 leading-relaxed mb-4">
            Welcome to Ayka Engitech Private Limited (operating under the brand EnvoRobo). By accessing or using our website, you agree to comply with and be bound by the following Terms and Conditions. Please read them carefully before using our services.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            1. General
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            These Terms & Conditions apply to all users of envorobo.com (referred to as “we,” “us,” or “our”).
          </p>
          <p className="text-slate-600 leading-relaxed">
            By using this website, you agree to follow these terms. If you do not agree, please do not use our website.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            2. Products and Services
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            We strive to display our products as accurately as possible. However:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>Product colors may vary slightly due to screen settings and lighting conditions.</li>
            <li>All products are subject to availability.</li>
            <li>We reserve the right to modify, update, or discontinue any product at any time without prior notice.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            3. Pricing
          </h2>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>All prices are listed in Indian Rupees (INR).</li>
            <li>Prices are inclusive of applicable taxes unless stated otherwise.</li>
            <li>We reserve the right to change pricing, discounts, or offers at any time without prior notice.</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            4. Orders
          </h2>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Once you place an order, you will receive an order confirmation email.</li>
            <li>This email is only an acknowledgment and does not guarantee acceptance of the order.</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-2">
            We reserve the right to cancel or refuse any order due to:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>Product unavailability</li>
            <li>Pricing errors</li>
            <li>Suspicious or fraudulent activity</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            5. Payment
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            We accept multiple payment methods, including:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Credit/Debit Cards</li>
            <li>UPI</li>
            <li>Net Banking</li>
            <li>Cash on Delivery (COD) (if available)</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            Additional charges may apply for COD orders.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            6. Shipping
          </h2>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>We offer shipping across India.</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-2">
            Estimated delivery timelines are mentioned on product pages but may vary due to:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>Courier delays</li>
            <li>Weather conditions</li>
            <li>Public holidays or unforeseen circumstances</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            7. Returns and Refunds
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Please refer to our Return & Refund Policy page for complete details regarding eligibility, process, and timelines.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            8. Use of Website
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            You agree not to misuse the website. Prohibited activities include:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Hacking or unauthorized access</li>
            <li>Spreading malware or viruses</li>
            <li>Spamming or fraudulent activity</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            Violation may result in termination of access and legal action.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            9. Intellectual Property
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            All content on this website, including:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Logos</li>
            <li>Images</li>
            <li>Product designs</li>
            <li>Text and graphics</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            are the property of Ayka Engitech Private Limited (EnvoRobo) and are protected under applicable copyright laws.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Unauthorized use or reproduction is strictly prohibited.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            10. Privacy Policy
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Your use of this website is also governed by our Privacy Policy, which explains how we collect and use your information.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            11. Limitation of Liability
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            Ayka Engitech Private Limited shall not be held liable for any:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>Direct or indirect damages</li>
            <li>Loss of data or profits</li>
            <li>Issues arising from the use or inability to use our website or products</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            12. Governing Law
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            These Terms & Conditions are governed by the laws of India.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Any disputes shall be subject to the jurisdiction of courts in Kolkata, West Bengal.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            13. Contact Us
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            If you have any questions or need support, feel free to contact us:
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            📧 Email: <a href="mailto:info@envorobo.com" className="text-blue-400 hover:underline">info@envorobo.com</a><br />
            📞 Phone: 1800 833 8255<br />
            🌐 Website: <a href="https://envorobo.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">https://envorobo.com</a>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            Acceptance of Terms
          </h2>
          <p className="text-slate-600 leading-relaxed">
            By using our website, you confirm that you have read, understood, and agreed to these Terms & Conditions.
          </p>
        </section>
      </div>
      </div>

      <CTASection
        title="Still Have Questions?"
        description="Our legal team is here to clarify any points regarding our terms and conditions."
        primaryText="Contact Legal"
        primaryHref="/contact"
        secondaryText="Go to Home"
        onSecondaryClick={() => router.push("/")}
      />

      <Footer />
    </div>
  );
}
