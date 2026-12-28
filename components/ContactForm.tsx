
"use client";

import { useState } from "react";
import StarBorder from "@/components/StarBorder";
import { useForm } from "react-hook-form";
import {
  ChevronDown,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  topic: string;
  message: string;
  acceptTerms: boolean;
}

export default function ContactForm() {
  const [isTopicOpen, setIsTopicOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ContactFormData>();

  const topics = [
    "General Inquiry",
    "Technical Support",
    "Business Partnership",
    "Product Information",
    "Other",
  ];

  const onSubmit = (data: ContactFormData) => {
    console.log("Form submitted:", data);
    // Connect your backend or email service here.
  };

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    setValue("topic", topic, { shouldValidate: true });
    setIsTopicOpen(false);
  };

  const inputClass = `
    w-full rounded-xl border border-slate-200
    bg-[#F8FBFA] px-4 py-3.5
    text-sm font-medium text-[#172B3A]
    placeholder:text-slate-500
    outline-none transition-all duration-300
    hover:border-[#7DDA58]/40
    focus:border-[#7DDA58]
    focus:bg-white
    focus:ring-4 focus:ring-[#7DDA58]/10
  `;

  const errorClass = "mt-1.5 text-xs font-medium text-red-600";

  return (
    <section className="relative overflow-hidden bg-white px-4 pt-16 pb-6 sm:px-6 md:px-8 md:pt-20 md:pb-8">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#EAF7F1] opacity-70 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#EAF7F1] opacity-60 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* SECTION HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <h2 className="mb-5 text-3xl font-bold tracking-tight text-[#172B3A] md:text-5xl">
            Get In{" "}
            <span className="text-[#7DDA58]">
              Touch
            </span>
          </h2>

          <p className="text-base font-medium leading-relaxed text-slate-600 md:text-lg">
            Have a question or need assistance? Our team is here to
            help you find the right GPS tracking solution for your needs.
          </p>
        </motion.div>

        {/* FORM + MAP */}

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14">

          {/* CONTACT FORM */}

          <StarBorder
            as="div"
            color="#7DDA58"
            trailColor="#00CBE7"
            duration={4}
            stars={1}
            trailLength={0.35}
            thickness={1.5}
            radius={16}
            glow={0.7}
            hover="lap"
            clickPulse
            theme="light"
            backgroundColor="transparent"
            className="w-full"
          >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              rounded-2xl border border-slate-200
              bg-white p-5
              shadow-[0_8px_35px_rgba(23,43,58,0.06)]
              sm:p-8
            "
          >
            <div className="mb-7">
              <h3 className="text-2xl font-bold text-[#172B3A]">
                Send Us a Message
              </h3>

              <p className="mt-2 text-sm font-medium text-slate-600">
                Fill out the form below and we will get back to you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-5"
            >

              {/* NAME FIELDS */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    First Name
                  </label>

                  <input
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                    type="text"
                    placeholder="Enter first name"
                    className={inputClass}
                  />

                  {errors.firstName && (
                    <p className={errorClass}>
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Last Name
                  </label>

                  <input
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                    type="text"
                    placeholder="Enter last name"
                    className={inputClass}
                  />

                  {errors.lastName && (
                    <p className={errorClass}>
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              {/* EMAIL + PHONE */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Email Address
                  </label>

                  <input
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    type="email"
                    placeholder="example@email.com"
                    className={inputClass}
                  />

                  {errors.email && (
                    <p className={errorClass}>
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                    Phone Number
                  </label>

                  <input
                    {...register("phoneNumber", {
                      required: "Phone number is required",
                    })}
                    type="tel"
                    placeholder="+91 Enter phone number"
                    className={inputClass}
                  />

                  {errors.phoneNumber && (
                    <p className={errorClass}>
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>
              </div>

              {/* TOPIC DROPDOWN */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                  Select Topic
                </label>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsTopicOpen(!isTopicOpen)}
                    aria-expanded={isTopicOpen}
                    className={`
                      ${inputClass}
                      flex items-center justify-between
                      text-left
                    `}
                  >
                    <span
                      className={
                        selectedTopic
                          ? "text-[#172B3A]"
                          : "text-slate-500"
                      }
                    >
                      {selectedTopic || "Choose a topic"}
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 text-[#7DDA58] transition-transform duration-300 ${
                        isTopicOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isTopicOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="
                          absolute left-0 right-0 top-full z-30 mt-2
                          overflow-hidden rounded-xl
                          border border-slate-200 bg-white
                          shadow-xl
                        "
                      >
                        {topics.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => handleTopicSelect(topic)}
                            className="
                              w-full px-4 py-3 text-left
                              text-sm font-medium text-slate-700
                              transition-colors
                              hover:bg-[#EAF7F1]
                              hover:text-[#7DDA58]
                            "
                          >
                            {topic}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <input
                  type="hidden"
                  {...register("topic", {
                    required: "Please select a topic",
                  })}
                />

                {errors.topic && (
                  <p className={errorClass}>
                    {errors.topic.message}
                  </p>
                )}
              </div>

              {/* MESSAGE */}

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172B3A]">
                  Your Message
                </label>

                <textarea
                  {...register("message", {
                    required: "Message is required",
                  })}
                  placeholder="Tell us how we can help you..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />

                {errors.message && (
                  <p className={errorClass}>
                    {errors.message.message}
                  </p>
                )}
              </div>

              {/* TERMS + SUBMIT */}

              <div className="flex flex-col gap-5 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <label className="flex cursor-pointer items-start gap-2.5">
                    <input
                      {...register("acceptTerms", {
                        required: "You must accept the terms",
                      })}
                      type="checkbox"
                      className="
                        mt-1 h-4 w-4 shrink-0
                        cursor-pointer rounded
                        border-slate-300
                        accent-[#7DDA58]
                        focus:ring-[#7DDA58]
                      "
                    />

                    <span className="text-sm font-medium leading-6 text-slate-700">
                      I accept the terms and conditions.
                    </span>
                  </label>

                  {errors.acceptTerms && (
                    <p className={errorClass}>
                      {errors.acceptTerms.message}
                    </p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="
                    inline-flex shrink-0 items-center
                    justify-center gap-2
                    rounded-xl bg-[#7DDA58]
                    px-7 py-3.5
                    text-sm font-bold text-white
                    shadow-lg shadow-[#7DDA58]/20
                    transition-all duration-300
                    hover:bg-[#056B51]
                    hover:shadow-xl
                  "
                >
                  Send Message
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </motion.div>
          </StarBorder>

          {/* MAP SECTION */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="
              mb-5 flex items-center gap-3
            ">
              <div className="
                flex h-11 w-11 items-center justify-center
                rounded-xl bg-[#EAF7F1] text-[#7DDA58]
              ">
                <MapPin className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#172B3A]">
                  Visit Our Office
                </h3>

                <p className="text-sm font-medium text-slate-600">
                  Find us on the map
                </p>
              </div>
            </div>

            <div className="
              h-80 overflow-hidden rounded-2xl
              border border-slate-200
              bg-[#EAF7F1]
              shadow-[0_8px_35px_rgba(23,43,58,0.07)]
              sm:h-96 lg:h-[540px]
            ">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.146521148293!2d88.35190667602751!3d22.573622632931546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277005f04e08b%3A0x52d146f7502e6ce8!2sAyka%20Engitech%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1761052295668!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ayka Engitech Pvt. Ltd. Location"
                className="h-full w-full"
              />
            </div>

            <p className="mt-4 text-sm font-medium leading-6 text-slate-600">
              Visit our office for enquiries about EnvoRobo GPS tracking
              solutions and business support.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
