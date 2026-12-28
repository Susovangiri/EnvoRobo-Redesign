"use client";

import BlogDetailView, { BlogDetailData } from "@/components/BlogDetailView";

const blogData: BlogDetailData = {
  category: "GPS Tech",
  date: "11 June 2025",
  readTime: "4 min read",
  title: "What Is the Real Purpose of GPS in Modern Cars?",
  tagline:
    "Beyond turn-by-turn navigation: theft recovery, fleet management, insurance benefits, and smarter daily driving.",
  description:
    "Most people think of GPS only as a map on their dashboard. In reality, embedded and aftermarket GPS telemetry powers everything from emergency roadside assistance to real-time fleet logistics and family safety.",
  imageUrl: "/blogs/gps.jpeg",
  imageAlt: "GPS technology in modern vehicles",
  neuralBenefits: [
    "Sub-5-meter live location accuracy in urban & highway zones",
    "AI-powered route history & stop-duration analytics",
    "Overspeeding & rash-driving alerts for family vehicles",
    "SOS emergency location sharing with one tap",
    "Lower insurance premiums with verified tracking",
  ],
  sections: [
    {
      heading: "1. Real-Time Visibility for Families & Fleets",
      body: "Know when your loved ones reach their destination safely, or monitor delivery vehicles across multiple cities from a single dashboard.",
    },
    {
      heading: "2. Data-Driven Maintenance & Cost Savings",
      body: "GPS mileage logs and idle-time reports help you schedule servicing on time and cut down unnecessary fuel expenses.",
    },
    {
      heading: "3. Rapid Recovery in Emergencies",
      body: "In the event of an accident or theft, accurate live coordinates help emergency responders and authorities reach your vehicle faster.",
    },
  ],
};

export default function PurposeOfGpsPage() {
  return <BlogDetailView data={blogData} />;
}
