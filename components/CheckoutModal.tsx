"use client";

import React, { useState } from "react";
import { X, ChevronRight, MapPin, CreditCard, ShieldCheck, CheckCircle, Truck, ShoppingCart } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { products } from "@/lib/products";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: {
    name: string;
    price: number;
    image: string;
  };
}

type Step = "address" | "payment" | "review" | "success";

export default function CheckoutModal({ isOpen, onClose, product }: CheckoutModalProps) {
  const [step, setStep] = useState<Step>("address");
  const { cartItems, totalPrice } = useCart();

  if (!isOpen) return null;

  const fallbackProduct = product ?? {
    name: products[0].name,
    price: products[0].price,
    image: products[0].images[0],
  };

  const summaryItems =
    cartItems.length > 0
      ? cartItems
      : [{ id: "direct", ...fallbackProduct, quantity: 1 }];
  const summaryTotal = cartItems.length > 0 ? totalPrice : fallbackProduct.price;
  const summaryTitle = summaryItems.map((i) => i.name).join(", ");

  const renderStep = () => {
    switch (step) {
      case "address":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Delivery Address
            </h3>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-cyan-400 outline-none" />
              <input type="text" placeholder="Phone Number" className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-cyan-400 outline-none" />
              <textarea placeholder="Complete Address" className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-cyan-400 outline-none h-24" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Pincode" className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-cyan-400 outline-none" />
                <input type="text" placeholder="City" className="w-full bg-black border border-zinc-800 rounded-xl p-3 text-sm text-white focus:border-cyan-400 outline-none" />
              </div>
            </div>
            <button 
              onClick={() => setStep("payment")}
              className="w-full bg-yellow-400 text-black font-bold py-4 rounded-xl hover:bg-yellow-500 transition-all flex items-center justify-center gap-2"
            >
              Continue to Payment
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        );
      case "payment":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-cyan-400" />
              Payment Method
            </h3>
            <div className="space-y-3">
              {["UPI (GPay, PhonePe)", "Credit / Debit Card", "Net Banking", "Cash on Delivery"].map((method) => (
                <label key={method} className="flex items-center justify-between p-4 border border-zinc-800 rounded-xl hover:bg-zinc-800/50 cursor-pointer group transition-colors">
                  <span className="text-sm text-zinc-300 group-hover:text-white">{method}</span>
                  <input type="radio" name="payment" className="w-4 h-4 accent-cyan-400" />
                </label>
              ))}
            </div>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => setStep("address")}
                className="flex-1 border border-zinc-800 text-zinc-400 font-bold py-4 rounded-xl hover:text-white transition-all"
              >
                Back
              </button>
              <button 
                onClick={() => setStep("review")}
                className="flex-2 bg-yellow-400 text-black font-bold py-4 px-8 rounded-xl hover:bg-yellow-500 transition-all"
              >
                Review Order
              </button>
            </div>
          </div>
        );
      case "review":
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h3 className="text-lg font-bold text-white">Order Summary</h3>
            <div className="space-y-3">
              {summaryItems.map((item) => (
                <div key={item.id} className="bg-black border border-zinc-800 rounded-xl p-4 flex gap-4">
                  <div className="relative w-16 h-16 bg-zinc-900 rounded-lg overflow-hidden shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-contain" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold text-yellow-400 mt-1">₹{item.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t border-zinc-800 pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Subtotal</span>
                <span className="text-white">₹{summaryTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">Delivery</span>
                <span className="text-green-500 font-medium">FREE</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-zinc-800 mt-2">
                <span className="text-white">Total</span>
                <span className="text-yellow-400">₹{summaryTotal.toLocaleString()}</span>
              </div>
            </div>
            <button 
              onClick={() => setStep("success")}
              className="w-full bg-cyan-500 text-white font-bold py-4 rounded-xl hover:bg-cyan-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <ShieldCheck className="w-5 h-5" />
              PLACE ORDER
            </button>
          </div>
        );
      case "success":
        return (
          <div className="text-center py-10 space-y-6 animate-in zoom-in duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-4">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h3 className="text-3xl font-black text-white italic">THANK YOU!</h3>
            <p className="text-zinc-400 max-w-xs mx-auto">
              Your order for <strong>{summaryTitle}</strong> has been placed successfully.
            </p>
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl inline-block">
              <p className="text-xs text-zinc-500">Order ID</p>
              <p className="text-sm font-mono font-bold text-cyan-400">ENVO-4829375</p>
            </div>
            <div className="pt-6">
              <button 
                onClick={onClose}
                className="w-full bg-zinc-800 text-white font-bold py-4 rounded-xl hover:bg-zinc-700 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Checkout</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`w-2 h-2 rounded-full ${step === "address" ? 'bg-cyan-400' : 'bg-zinc-700'}`}></span>
                <span className={`w-2 h-2 rounded-full ${step === "payment" ? 'bg-cyan-400' : 'bg-zinc-700'}`}></span>
                <span className={`w-2 h-2 rounded-full ${step === "review" ? 'bg-cyan-400' : 'bg-zinc-700'}`}></span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white p-2 hover:bg-zinc-800 rounded-full transition-all">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          {renderStep()}
        </div>

        <div className="p-4 bg-zinc-950/50 flex items-center justify-center gap-6">
           <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
             <ShieldCheck className="w-3 h-3 text-green-500" />
             Secure Payment
           </div>
           <div className="flex items-center gap-2 text-[10px] text-zinc-500 uppercase font-bold tracking-widest">
             <Truck className="w-3 h-3 text-cyan-400" />
             Fast Delivery
           </div>
        </div>
      </div>
    </div>
  );
}
