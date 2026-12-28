"use client";

import BlogDetailView, { BlogDetailData } from "@/components/BlogDetailView";

const blogData: BlogDetailData = {
  category: "Accessories",
  date: "28 August 2025",
  readTime: "7 min read",
  title: "Best Car Accessories for New Car Owners in India 2025",
  tagline:
    "Dash cams, tyre inflators, smart GPS trackers, and essential upgrades worth considering for your new ride.",
  description:
    "Bringing home a new car is exciting, but Indian road conditions demand a few smart upgrades. From protecting your paint and tyres to securing your vehicle with connected tech, these essentials make every drive safer and more comfortable.",
  imageUrl: "/blogs/accessories.jpeg",
  imageAlt: "Best car accessories for new car owners",
  neuralBenefits: [
    "Connected GPS & OBD-II telemetry for new car protection",
    "Smart tyre pressure & battery health monitoring",
    "Incident-ready dashcam & emergency SOS integration",
    "Zero-wire-cut accessories that preserve car warranty",
    "All-in-one mobile app control for daily convenience",
  ],
  sections: [
    {
      heading: "1. Plug-and-Play OBD GPS Tracker",
      body: "Protect your brand-new investment from day one without cutting a single wire, keeping your manufacturer warranty 100% intact.",
    },
    {
      heading: "2. Dual-Channel Dash Cam",
      body: "Record crystal-clear front and rear footage to protect yourself against false claims and capture unexpected road incidents.",
    },
    {
      heading: "3. Portable Digital Tyre Inflator",
      body: "Maintain optimal tyre pressure on long highway trips to improve fuel efficiency, braking safety, and tyre lifespan.",
    },
  ],
};

export default function BestCarAccessoriesPage() {
  return <BlogDetailView data={blogData} />;
}
