"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type SupportModalProps = {
  open: boolean;
  onClose: () => void;
  supportEmail?: string;
  supportPhone?: string;
};

export default function SupportModal({
  open,
  onClose,
  supportEmail = "support@envorobo.com",
  supportPhone = "1800 833 8255",
}: SupportModalProps) {
  const [activeView, setActiveView] = useState<"options" | "form">("options");
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(supportPhone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${supportEmail}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent!");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-md"
          >
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
              <h3 className="mb-6 text-center text-2xl font-extrabold text-[#172B3A]">
                {activeView === "options" ? "Get in Touch" : "Request Support"}
              </h3>

              {activeView === "options" ? (
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex cursor-pointer items-center rounded-2xl border border-slate-200 bg-[#F8FBFA] p-4 transition-colors hover:border-[#00CBE7] hover:bg-[#00CBE7]/5"
                    onClick={handleCopyPhone}
                  >
                    <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00CBE7]/15">
                      <svg
                        className="h-6 w-6 text-[#00CBE7]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#172B3A]">Call Us</p>
                      <p className="text-sm font-medium text-slate-600">{supportPhone}</p>
                    </div>
                    <span className="text-sm font-bold text-[#00CBE7]">
                      {copied ? "Copied!" : "Tap to Copy"}
                    </span>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex cursor-pointer items-center rounded-2xl border border-slate-200 bg-[#F8FBFA] p-4 transition-colors hover:border-[#7DDA58] hover:bg-[#7DDA58]/10"
                    onClick={handleEmailClick}
                  >
                    <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7DDA58]/20">
                      <svg
                        className="h-6 w-6 text-[#172B3A]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#172B3A]">Email Us</p>
                      <p className="text-sm font-medium text-slate-600">{supportEmail}</p>
                    </div>
                    <span className="text-sm font-bold text-[#059669]">
                      Send Email
                    </span>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex cursor-pointer items-center rounded-2xl border border-slate-200 bg-[#F8FBFA] p-4 transition-colors hover:border-[#00CBE7] hover:bg-[#00CBE7]/5"
                    onClick={() => setActiveView("form")}
                  >
                    <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#00CBE7]/15">
                      <svg
                        className="h-6 w-6 text-[#00CBE7]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#172B3A]">Send Message</p>
                      <p className="text-sm font-medium text-slate-600">
                        Fill out our contact form
                      </p>
                    </div>
                    <span className="text-sm font-bold text-[#00CBE7]">
                      Open Form
                    </span>
                  </motion.div>
                </div>
              ) : (
                <motion.form
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  <input
                    type="text"
                    placeholder="Name"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFA] px-4 py-3 text-sm font-medium text-[#172B3A] placeholder-slate-400 transition focus:border-[#00CBE7] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FBFA] px-4 py-3 text-sm font-medium text-[#172B3A] placeholder-slate-400 transition focus:border-[#00CBE7] focus:bg-white focus:outline-none"
                  />
                  <textarea
                    placeholder="Message"
                    required
                    rows={4}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-[#F8FBFA] px-4 py-3 text-sm font-medium text-[#172B3A] placeholder-slate-400 transition focus:border-[#00CBE7] focus:bg-white focus:outline-none"
                  />
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setActiveView("options")}
                      className="flex-1 cursor-pointer rounded-xl border border-slate-200 bg-slate-100 py-3 font-bold text-[#172B3A] transition hover:bg-slate-200"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 cursor-pointer rounded-xl bg-[#7DDA58] py-3 font-bold text-[#052e16] shadow-sm shadow-[#7DDA58]/20 transition hover:bg-[#6bc947]"
                    >
                      Send Message
                    </button>
                  </div>
                </motion.form>
              )}

              <button
                onClick={onClose}
                className="mt-6 w-full cursor-pointer text-center text-sm font-semibold text-[#172B3A] transition hover:text-[#00CBE7]"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
