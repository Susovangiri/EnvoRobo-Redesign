
"use client";

import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  rating: number;
  comment: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Fleet Manager",
    company: "LogiTrans Solutions",
    rating: 5,
    comment:
      "EnvoRobo has transformed our fleet management. Real-time tracking and geofence alerts have reduced fuel costs by 30% and improved delivery times significantly.",
    initials: "RK",
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Operations Head",
    company: "Swift Logistics",
    rating: 5,
    comment:
      "The anti-theft features and remote engine lock give us peace of mind. We've successfully recovered two stolen vehicles using EnvoRobo's live tracking system.",
    initials: "PS",
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Business Owner",
    company: "Patel Transport Co.",
    rating: 5,
    comment:
      "Outstanding service! The fuel monitoring and speed alerts have helped us identify driver behavior issues. Customer support is responsive and helpful.",
    initials: "AP",
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Transport Coordinator",
    company: "Metro Deliveries",
    rating: 4,
    comment:
      "Excellent GPS tracking accuracy. The vehicle history playback feature is incredibly useful for route optimization. Highly recommend for any transport business.",
    initials: "SR",
  },
  {
    id: 5,
    name: "Vikram Singh",
    role: "Logistics Director",
    company: "National Freight Services",
    rating: 5,
    comment:
      "The AI vehicle management system is a game-changer. We now have complete visibility of our 200+ vehicle fleet. Installation was quick and the system is very reliable.",
    initials: "VS",
  },
  {
    id: 6,
    name: "Meera Joshi",
    role: "Fleet Supervisor",
    company: "Express Cargo",
    rating: 5,
    comment:
      "Multiple geofence zones and instant alerts have made monitoring so much easier. The battery cut alarm once saved us from a major theft attempt. Worth every penny!",
    initials: "MJ",
  },
];

// ==========================================
// STAR RATING
// ==========================================

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1 mb-5">
      {[...Array(5)].map((_, index) => (
        <Star
          key={index}
          className={`w-[18px] h-[18px] ${
            index < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200"
          }`}
        />
      ))}

      <span className="text-sm text-slate-700 ml-2 font-bold">
        {rating}.0 / 5
      </span>
    </div>
  );
};

// ==========================================
// TESTIMONIAL CARD
// ==========================================

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -7 }}
      className="group relative bg-white border border-slate-200 rounded-2xl p-6 md:p-7 overflow-hidden shadow-[0_4px_20px_rgba(23,43,58,0.05)] hover:border-[#7DDA58]/50 hover:shadow-[0_15px_40px_rgba(7,135,101,0.12)] transition-all duration-300 flex flex-col"
    >
      {/* Decorative Quote Icon */}

      <div className="absolute top-5 right-5 w-12 h-12 rounded-full bg-[#EAF7F1] flex items-center justify-center group-hover:bg-[#7DDA58] transition-colors duration-300">
        <Quote className="w-5 h-5 text-[#7DDA58] group-hover:text-white transition-colors duration-300" />
      </div>

      {/* User Information */}

      <div className="flex items-center gap-4 mb-6 relative z-10 pr-10">

        <div className="w-13 h-13 min-w-13 h-[52px] rounded-full bg-[#EAF7F1] border border-[#7DDA58]/20 flex items-center justify-center shrink-0 group-hover:bg-[#7DDA58] transition-colors duration-300">
          <span className="text-[#7DDA58] font-extrabold text-sm group-hover:text-white transition-colors duration-300">
            {testimonial.initials}
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="text-[#172B3A] font-extrabold text-[16px] md:text-[17px] tracking-tight truncate">
            {testimonial.name}
          </h3>

          <p className="text-slate-600 text-sm mt-1 font-medium">
            {testimonial.role}
          </p>

          <p className="text-[#7DDA58] text-sm font-bold mt-1 truncate">
            {testimonial.company}
          </p>
        </div>
      </div>

      {/* Star Rating */}

      <StarRating rating={testimonial.rating} />

      {/* Review */}

      <p className="text-slate-700 text-[14px] md:text-[15px] leading-[1.85] font-medium relative z-10 flex-1">
        &ldquo;{testimonial.comment}&rdquo;
      </p>

      {/* Bottom Decorative Line */}

      <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[1.5px] text-slate-600 font-bold">
          Client Feedback
        </span>

        <div className="w-8 h-1 rounded-full bg-[#7DDA58]/40 group-hover:w-12 group-hover:bg-[#7DDA58] transition-all duration-300" />
      </div>

    </motion.div>
  );
}

// ==========================================
// MAIN TESTIMONIALS SECTION
// ==========================================

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative bg-white text-[#172B3A] px-4 py-20 md:px-8 md:py-24 overflow-hidden"
    >

      {/* Background Decorative Elements */}

      <div className="absolute top-10 left-0 w-80 h-80 bg-[#EAF7F1] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#EAF7F1] rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto relative z-10">

        {/* SECTION HEADER */}

        <motion.div
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-14 md:mb-16"
        >

          {/* Main Heading */}

          <h2 className="text-3xl md:text-5xl font-extrabold mb-5 tracking-tight text-[#172B3A]">
            What Our Clients{" "}
            <span className="text-[#7DDA58]">
              Say
            </span>
          </h2>

          {/* Description */}

          <p className="text-slate-600 text-base md:text-lg font-medium max-w-3xl mx-auto leading-relaxed">
            Trusted by thousands of businesses across India for reliable GPS
            tracking solutions.
          </p>

          {/* Decorative Line */}

          <div className="flex items-center justify-center mt-7">
            <div className="w-12 h-1 rounded-full bg-[#7DDA58]" />
          </div>

        </motion.div>

        {/* TESTIMONIAL GRID */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">

          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
