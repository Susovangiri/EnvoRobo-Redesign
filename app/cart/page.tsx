"use client";

import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Truck, CreditCard, Lock, CheckCircle, Info, ChevronRight, Zap } from "lucide-react";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, isLoggedIn, login, clearCart } = useCart();
  const [checkoutStep, setCheckoutStep] = React.useState<"cart" | "address" | "payment" | "processing" | "success">("cart");
  const [orderedSummary, setOrderedSummary] = React.useState<string>("");
  const paymentTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (paymentTimerRef.current) {
        clearTimeout(paymentTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#172B3A]">
      <Header />
      
      <main className="pt-0 sm:pt-4 pb-20">
        {/* Standardized Hero Header */}
        <section className="pt-4 pb-8 sm:py-10 px-4 md:px-8 bg-gradient-to-br from-white via-[#F8FBFA] to-[#EAF7F1]/60 border-b border-slate-200/80 mb-8 sm:mb-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex justify-center mb-4">
                <div className="bg-[#7DDA58] p-3 rounded-2xl rotate-6 shadow-lg shadow-[#7DDA58]/20">
                  <ShoppingBag className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#172B3A] mb-3">Shopping Bag</h1>
              <p className="text-slate-500 text-xs sm:text-sm uppercase tracking-[0.2em] font-semibold">
                Review your items and proceed to secure checkout
              </p>
            </motion.div>
          </div>
        </section>

        <div className="px-4 md:px-8 2xl:px-16 max-w-7xl mx-auto">
          {cartItems.length === 0 ? (
            <div className="text-center py-20 bg-[#F8FBFA] rounded-3xl border border-slate-200 border-dashed">
              <div className="w-20 h-20 bg-[#EAF7F1] rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-[#7DDA58]" />
              </div>
              <h2 className="text-xl font-bold text-[#172B3A] mb-2">Your bag is empty</h2>
              <p className="text-slate-500 mb-8">Looks like you haven&apos;t added anything to your bag yet.</p>
              <Link href="/#products" className="bg-[#7DDA58] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#066d52] transition-all inline-block shadow-md shadow-[#7DDA58]/20">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="bg-white border border-slate-200/80 rounded-2xl p-4 flex gap-6 group hover:border-[#7DDA58]/40 transition-colors shadow-sm">
                    <div className="relative w-24 h-24 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 border border-slate-200/80">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-2" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-[#172B3A] text-lg tracking-tight">{item.name}</h3>
                          <p className="text-[10px] text-[#7DDA58] mt-1 uppercase font-bold tracking-widest">Professional GPS Tracker</p>
                        </div>
                        <p className="font-bold text-lg text-[#172B3A]">₹{item.price.toLocaleString()}</p>
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-lg p-1">
                          <button 
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-slate-200 rounded transition-colors text-slate-600 hover:text-[#172B3A]"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-sm font-bold min-w-[20px] text-center text-[#172B3A]">{item.quantity}</span>
                          <button 
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-slate-200 rounded transition-colors text-slate-600 hover:text-[#172B3A]"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1 text-[10px] uppercase font-bold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sticky top-28 shadow-[0_12px_36px_rgba(15,23,42,0.06)]">
                  <h2 className="text-xl font-bold text-[#172B3A] mb-6 pb-4 border-b border-slate-200">Order Summary</h2>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="text-[#172B3A] font-medium">₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Estimated Shipping</span>
                      <span className="text-[#7DDA58] font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Tax</span>
                      <span className="text-[#172B3A] font-medium">Calculated at checkout</span>
                    </div>
                    <div className="pt-4 border-t border-slate-200 flex justify-between items-baseline">
                      <span className="font-bold uppercase text-xs text-slate-600">Total</span>
                      <span className="text-3xl font-black text-[#172B3A]">₹{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  {!isLoggedIn ? (
                    <div className="space-y-4">
                      <button 
                        onClick={() => login("Rahul S.")}
                        className="w-full bg-[#172B3A] text-white font-bold py-4 rounded-xl hover:bg-[#0f1f2b] transition-all flex items-center justify-center gap-2 uppercase tracking-tight"
                      >
                        LOGIN TO CHECKOUT
                      </button>
                      <p className="text-[10px] text-slate-500 text-center uppercase tracking-widest">
                        Secure login required to continue
                      </p>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setCheckoutStep("payment")}
                      className="w-full bg-[#7DDA58] text-white font-bold py-4 rounded-xl hover:bg-[#066d52] transition-all shadow-lg shadow-[#7DDA58]/20 flex items-center justify-center gap-2 uppercase tracking-tight"
                    >
                      <ShieldCheck className="w-5 h-5" />
                      PROCEED TO CHECKOUT
                    </button>
                  )}

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                      <ShieldCheck className="w-4 h-4 text-[#7DDA58]" />
                      <span>Secure payments via Razorpay</span>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                      <Truck className="w-4 h-4 text-[#7DDA58]" />
                      <span>Fast doorstep delivery</span>
                    </div>
                  </div>

                  {/* Policies Context */}
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Info className="w-3 h-3" />
                      Policies & Terms
                    </h4>
                    <div className="space-y-2">
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        By proceeding, you agree to EnvoRobo&apos;s <Link href="/terms" className="text-[#7DDA58] font-semibold hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-[#7DDA58] font-semibold hover:underline">Privacy Policy</Link>.
                      </p>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        <strong>Refund & Return:</strong> 7-day easy replacement for manufacturing defects. For full policy, visit <Link href="/refund" className="text-[#7DDA58] font-semibold hover:underline">Refund & Return Policy</Link>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Razorpay Mock Overlay */}
        {(checkoutStep === "payment" || checkoutStep === "processing") && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="bg-white text-black w-full max-w-md rounded-xl overflow-hidden shadow-2xl animate-in zoom-in duration-300">
              <div className="bg-blue-600 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                    <span className="text-blue-600 font-black italic text-xl">R</span>
                  </div>
                  <span className="text-white font-bold tracking-tight">Razorpay</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-blue-100 uppercase font-bold tracking-widest">Amount to Pay</p>
                  <p className="text-white font-bold">₹{totalPrice.toLocaleString()}</p>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {checkoutStep === "payment" ? (
                  <>
                    <div className="space-y-4">
                      <div className="p-3 border border-gray-200 rounded-lg flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors border-l-4 border-l-blue-600">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5 text-gray-500" />
                          <span className="text-sm font-medium">Cards (Visa, Mastercard, RuPay)</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="p-3 border border-gray-200 rounded-lg flex items-center justify-between hover:bg-gray-50 cursor-pointer transition-colors">
                        <div className="flex items-center gap-3">
                          <Zap className="w-5 h-5 text-gray-500" />
                          <span className="text-sm font-medium">UPI (GPay, PhonePe, Paytm)</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        const summary = cartItems
                          .map((i) => `${i.name}${i.quantity > 1 ? ` (x${i.quantity})` : ""}`)
                          .join(", ");
                        setOrderedSummary(summary || "your order");
                        setCheckoutStep("processing");
                        paymentTimerRef.current = setTimeout(() => {
                          setCheckoutStep("success");
                          clearCart();
                        }, 3000);
                      }}
                      className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                    >
                      PAY NOW ₹{totalPrice.toLocaleString()}
                    </button>
                    
                    <p className="text-[10px] text-gray-400 text-center flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" />
                      Trustfully secured by Razorpay
                    </p>
                  </>
                ) : (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                    <div>
                      <p className="font-bold text-lg">Processing Payment</p>
                      <p className="text-sm text-gray-500">Please do not refresh or close this window.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Success Overlay */}
        {checkoutStep === "success" && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-white/95 backdrop-blur-xl text-[#172B3A]">
            <div className="text-center space-y-8 animate-in zoom-in duration-500 max-w-md">
              <div className="w-24 h-24 bg-[#EAF7F1] rounded-full flex items-center justify-center mx-auto shadow-lg shadow-[#7DDA58]/10">
                <CheckCircle className="w-12 h-12 text-[#7DDA58]" />
              </div>
              <div className="space-y-3">
                <h2 className="text-4xl font-black tracking-tight text-[#172B3A]">Order Placed!</h2>
                <p className="text-slate-600">
                  Your payment was successful and your order for <strong>{orderedSummary}</strong> is being processed.
                </p>
              </div>
              <div className="bg-[#F8FBFA] border border-slate-200 p-6 rounded-2xl">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Order Confirmation ID</p>
                <p className="text-xl font-mono text-[#7DDA58] font-black">ENVO-9284751</p>
              </div>
              <div className="pt-4 space-y-4">
                <Link href="/#products" className="w-full bg-[#7DDA58] text-white font-bold py-4 px-12 rounded-xl hover:bg-[#066d52] transition-all inline-block shadow-md shadow-[#7DDA58]/20">
                  BACK TO SHOP
                </Link>
                <Link href="/shipping" className="block w-full text-slate-500 hover:text-[#7DDA58] text-xs font-bold uppercase tracking-widest">
                  View Shipping &amp; Tracking Info
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
