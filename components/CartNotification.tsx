"use client";

import React, { useEffect } from "react";
import { CheckCircle, ArrowRight, X } from "lucide-react";
import Link from "next/link";

interface CartNotificationProps {
  isVisible: boolean;
  onClose: () => void;
  productName: string;
}

export default function CartNotification({
  isVisible,
  onClose,
  productName,
}: CartNotificationProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-24 right-4 z-[110] animate-in slide-in-from-right duration-300">
      <div className="bg-zinc-900 border border-zinc-800 shadow-2xl rounded-2xl p-4 w-80 relative overflow-hidden">
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-yellow-400 notification-progress"></div>
        
        <div className="flex gap-4">
          {/* ... existing content ... */}
          <div className="bg-green-500/20 p-2 rounded-full h-fit">
            <CheckCircle className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1">
            <h4 className="text-white font-bold text-sm">Added to Cart!</h4>
            <p className="text-zinc-400 text-xs mt-1 truncate">{productName}</p>
            
            <div className="flex flex-col gap-2 mt-4">
              <Link 
                href="/cart"
                className="w-full bg-yellow-400 text-black text-center py-2 rounded-lg font-bold text-xs hover:bg-yellow-500 transition-colors flex items-center justify-center gap-2"
              >
                Go to Cart
                <ArrowRight className="w-3 h-3" />
              </Link>
              <button 
                onClick={onClose}
                className="w-full text-zinc-400 text-[10px] hover:text-white transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-zinc-600 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <style jsx>{`
        .notification-progress {
          animation: shrink 5s linear forwards;
        }
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}
