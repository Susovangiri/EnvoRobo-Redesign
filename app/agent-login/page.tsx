"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AgentLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your Agent ID / Email and Password.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1]/60 text-[#172B3A] flex flex-col justify-between">
      <Header />

      <main className="flex-grow pt-28 pb-16 flex items-center justify-center relative overflow-hidden px-4">
        <div className="pointer-events-none absolute top-1/4 left-1/4 w-96 h-96 bg-[#7DDA58]/10 rounded-full blur-3xl -z-10" />
        <div className="pointer-events-none absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl border border-slate-200/80 p-8 rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] relative"
        >
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#7DDA58] to-emerald-400 rounded-t-full" />

          <div className="text-center mb-7">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF7F1] text-[#7DDA58]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[#172B3A] mb-2">
              Agent Login
            </h1>
            <p className="text-slate-500 text-sm">
              Access your EnvoRobo GPS tracking &amp; fleet dashboard.
            </p>
          </div>

          {isSuccess ? (
            <div className="py-6 text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF7F1] text-[#7DDA58]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h2 className="text-2xl font-bold text-[#172B3A]">
                Agent Login Successful!
              </h2>
              <p className="text-sm text-slate-600">
                Welcome back, <span className="font-semibold text-[#172B3A]">{email}</span>.
              </p>
              <div className="rounded-2xl border border-[#7DDA58]/20 bg-[#F8FBFA] p-4 text-left text-xs text-slate-600 space-y-1.5">
                <p><span className="font-semibold text-[#172B3A]">Agent ID:</span> AG-ENVO-2048</p>
                <p><span className="font-semibold text-[#172B3A]">Active Vehicles:</span> 24 Online</p>
                <p><span className="font-semibold text-[#172B3A]">Status:</span> Connected to EnvoRobo Cloud</p>
              </div>
              <Link
                href="/"
                className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[#7DDA58] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#066d52] transition-colors"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="agent-email" className="text-[#172B3A] font-semibold">
                Agent ID or Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input
                  id="agent-email"
                  type="text"
                  placeholder="agent@envorobo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="agent-password" className="text-[#172B3A] font-semibold">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input
                  id="agent-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-[#172B3A]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && <p className="text-xs font-medium text-red-500">{error}</p>}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-11 rounded-xl bg-[#7DDA58] hover:bg-[#066d52] text-white font-semibold shadow-md shadow-[#7DDA58]/20 cursor-pointer"
            >
              {isSubmitting ? "Connecting..." : "Sign In to Dashboard"}
            </Button>
          </form>
          )}

          <div className="mt-6 pt-5 border-t border-slate-200/80 text-center space-y-2">
            <a
              href="https://data.envorobo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7DDA58] hover:underline"
            >
              Open Direct Portal (data.envorobo.com)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="text-xs text-slate-500">
              Need an agent account?{" "}
              <Link href="/contact" className="text-[#7DDA58] font-semibold hover:underline">
                Contact Support
              </Link>
            </p>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
