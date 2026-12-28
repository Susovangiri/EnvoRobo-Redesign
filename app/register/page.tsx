"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ShieldCheck, User, Mail, Phone, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const { login } = useCart();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, agree: checked }));
    if (errors.agree) {
      setErrors((prev) => ({ ...prev, agree: "" }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Invalid phone number";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    if (!formData.agree) {
      newErrors.agree = "You must agree to the terms and privacy policy";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate API registration delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Automatically log the user in via CartContext
    login(formData.name);
    
    // Redirect to homepage after 3 seconds
    setTimeout(() => {
      router.push("/");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1]/60 text-[#172B3A] flex flex-col justify-between">
      <Header />
      
      <main className="flex-grow pt-28 pb-16 flex items-center justify-center relative overflow-hidden px-4">
        {/* Sleek dynamic background decorations */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#7DDA58]/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>
        
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="register-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-lg bg-white/95 backdrop-blur-xl border border-slate-200/80 p-8 rounded-3xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] relative"
            >
              {/* Premium Glow line at top */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#7DDA58] to-emerald-400 rounded-t-full"></div>
              
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-[#172B3A] mb-2">Create Account</h1>
                <p className="text-slate-500 text-sm">Join EnvoRobo and secure your vehicles today.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#172B3A] font-semibold">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className="pl-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#172B3A] font-semibold">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#172B3A] font-semibold">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-[#172B3A] font-semibold">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="pl-10 pr-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-500 hover:text-zinc-300"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#172B3A] font-semibold">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="pl-10 pr-10 bg-[#F8FBFA] border-slate-200 text-[#172B3A] placeholder-slate-400 focus-visible:ring-[#7DDA58]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-3 text-slate-500 hover:text-zinc-300"
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword}</p>}
                </div>

                {/* Agreement Checkbox */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-2 pt-2">
                    <Checkbox
                      id="agree"
                      checked={formData.agree}
                      onCheckedChange={handleCheckboxChange}
                      className="mt-1 border-zinc-700 data-[state=checked]:bg-yellow-400 data-[state=checked]:text-black"
                    />
                    <label
                      htmlFor="agree"
                      className="text-xs text-zinc-400 leading-normal cursor-pointer select-none"
                    >
                      I agree to the{" "}
                      <Link href="/terms" className="text-cyan-400 hover:underline">
                        Terms & Conditions
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-cyan-400 hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </label>
                  </div>
                  {errors.agree && <p className="text-xs text-red-500">{errors.agree}</p>}
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold h-11 rounded-xl transition-all shadow-lg hover:shadow-yellow-400/10 mt-6 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <ShieldCheck className="h-5 w-5" />
                      Register Now
                    </>
                  )}
                </Button>
              </form>

              <div className="text-center mt-6 text-slate-500 text-xs">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    login("Rahul S.");
                    router.push("/");
                  }}
                  className="text-cyan-400 hover:underline font-medium"
                >
                  Sign In dynamically
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="w-full max-w-md bg-white border border-slate-200 p-8 rounded-3xl shadow-2xl text-center relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-yellow-400"></div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-16 h-16 bg-[#7DDA58]/15 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#7DDA58]/30"
              >
                <CheckCircle2 className="h-10 w-10 text-[#7DDA58]" />
              </motion.div>
              
              <h2 className="text-2xl font-extrabold text-[#172B3A] mb-2">Registration Complete!</h2>
              <p className="text-slate-600 text-sm mb-6">
                Welcome to EnvoRobo, <span className="text-[#172B3A] font-bold">{formData.name}</span>! Your account has been securely created.
              </p>
              
              <div className="p-4 bg-[#F8FBFA] rounded-2xl border border-slate-200 mb-6">
                <p className="text-xs font-medium text-slate-600">Redirecting to Homepage</p>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-2">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3 }}
                    className="bg-[#7DDA58] h-full rounded-full"
                  />
                </div>
              </div>
              
              <Button
                onClick={() => router.push("/")}
                className="w-full bg-[#7DDA58] hover:bg-[#6bc947] text-[#052e16] font-bold h-11 rounded-xl shadow-md shadow-[#7DDA58]/20"
              >
                Go to Homepage now
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
