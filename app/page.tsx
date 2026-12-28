// app/page.tsx
"use client";
import { useState } from "react";
import Header from "@/components/Header";
import ScrollToTarget from "@/components/ScrollToTarget";
import HeroSection from "@/components/HeroSection";
import ContactSection from "@/components/ContactSection";
import ContactForm from "@/components/ContactForm";
import FeaturesSection from "@/components/FeaturesSection";
import ProductSection from "@/components/ProductSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";
import SupportModal from "@/components/SupportModal";

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Scroll handler: runs on home to perform any saved scroll target */}
      <ScrollToTarget />

      {/* Main Content Area */}
      <HeroSection />

      {/* Features Section */}
      <FeaturesSection />

      {/* ProductSection Section */}
      <ProductSection />

      {/* Testimonials Section */}
      <TestimonialsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Contact Form */}
      <ContactForm />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Section */}
      <CTASection onSecondaryClick={() => setModalOpen(true)} />
      <SupportModal open={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
