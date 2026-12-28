"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-slate-600">Effective Date: 30-03-2026</p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-8 pb-14">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:p-10 md:p-12">
        <section className="mb-12">
          <p className="text-slate-600 leading-relaxed mb-4">
            At Ayka Engitech Private Limited (operating under the brand EnvoRobo), we value your privacy and are committed to safeguarding your personal information. This Privacy Policy outlines how we collect, use, disclose, and protect your data when you visit or make a purchase from our website.
          </p>
          <p className="text-slate-600 leading-relaxed">
            By using our website, you agree to the terms described in this policy.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            1. Information We Collect
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            To provide a seamless shopping experience, we may collect the following types of information:
          </p>
          <h3 className="text-xl font-semibold mb-2 text-[#172B3A] font-bold">a) Personal Information</h3>
          <p className="text-slate-600 leading-relaxed mb-2">
            When you interact with our website (place orders, sign up, or contact us), we may collect:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone Number</li>
            <li>Shipping & Billing Address</li>
            <li>Payment Details (processed securely via third-party gateways)</li>
          </ul>

          <h3 className="text-xl font-semibold mb-2 text-[#172B3A] font-bold">b) Non-Personal Information</h3>
          <p className="text-slate-600 leading-relaxed mb-2">
            We may automatically collect:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>IP Address</li>
            <li>Browser Type & Device Information</li>
            <li>Pages Visited and Time Spent</li>
            <li>Cookies and Usage Data</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            2. How We Use Your Information
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            We use the collected data for the following purposes:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed ml-4">
            <li>To process and deliver your orders</li>
            <li>To provide customer support and respond to queries</li>
            <li>To send order updates and service-related notifications</li>
            <li>To send promotional emails/offers (you can opt out anytime)</li>
            <li>To improve website performance and user experience</li>
            <li>To comply with legal obligations</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            3. Cookies and Tracking Technologies
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            We use cookies and similar technologies to enhance your browsing experience. Cookies help us:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Remember user preferences</li>
            <li>Analyze website traffic</li>
            <li>Improve functionality</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            You can disable cookies anytime through your browser settings.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            4. Data Security
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We implement industry-standard security measures to protect your personal data from unauthorized access, misuse, or disclosure.
          </p>
          <p className="text-slate-600 leading-relaxed font-semibold">
            However, please note:
          </p>
          <p className="text-slate-600 leading-relaxed">
            No method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            5. Sharing of Information
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We do not sell or rent your personal data. However, we may share your information in the following cases:
          </p>
          <h3 className="text-xl font-semibold mb-2 text-[#172B3A] font-bold">a) Service Providers</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Trusted third parties (such as payment gateways, logistics partners, and marketing tools) to complete your orders.
          </p>
          <h3 className="text-xl font-semibold mb-2 text-[#172B3A] font-bold">b) Legal Requirements</h3>
          <p className="text-slate-600 leading-relaxed">
            If required by law or to protect our legal rights and prevent fraud.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            6. Your Rights and Choices
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            You have the right to:
          </p>
          <ul className="list-disc list-inside text-slate-600 leading-relaxed mb-4 ml-4">
            <li>Access or update your personal data</li>
            <li>Request deletion of your data</li>
            <li>Opt out of marketing emails anytime</li>
            <li>Withdraw consent for data usage</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            To exercise these rights, contact us at: <br />
            Email: <a href="mailto:info@envorobo.com" className="text-blue-400 hover:underline">info@envorobo.com</a>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            7. Third-Party Links
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Our website may include links to third-party websites. We are not responsible for their privacy practices. We recommend reviewing their policies before sharing any personal information.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            8. Children’s Privacy
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Our website is not intended for individuals under the age of 18. We do not knowingly collect data from children. If such data is identified, it will be deleted promptly.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            9. Changes to This Policy
          </h2>
          <p className="text-slate-600 leading-relaxed">
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated Effective Date.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            10. Contact Us
          </h2>
          <p className="text-slate-600 leading-relaxed mb-2">
            If you have any questions or concerns regarding this Privacy Policy, please contact us:
          </p>
          <p className="text-slate-600 leading-relaxed mb-6">
            Email: <a href="mailto:info@envorobo.com" className="text-blue-400 hover:underline">info@envorobo.com</a><br />
            Website: <a href="https://envorobo.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">https://envorobo.com</a>
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-[#172B3A] font-bold">
            Consent
          </h2>
          <p className="text-slate-600 leading-relaxed">
            By using our website, you consent to this Privacy Policy and agree to its terms.
          </p>
        </section>
      </div>

      </div>

      <CTASection
        title="Privacy is a Right, Not a Luxury"
        description="Learn more about how EnvoRobo secures your vehicle data with enterprise-grade encryption."
        primaryText="Contact Support"
        primaryHref="/contact"
        secondaryText="View Terms"
        onSecondaryClick={() => router.push("/terms")}
      />

      <Footer />
    </div>
  );
}
