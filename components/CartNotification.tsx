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
      <div className="bg-[#172B3A] border border-[#00CBE7]/30 shadow-2xl shadow-[#172B3A]/40 rounded-2xl p-4 w-80 relative overflow-hidden">
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 h-1 bg-[#7DDA58] notification-progress"></div>
        
        <div className="flex gap-4">
          <div className="bg-[#7DDA58]/20 p-2 rounded-full h-fit">
            <CheckCircle className="w-5 h-5 text-[#7DDA58]" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-white font-bold text-sm">Added to Cart!</h4>
            <p className="text-slate-200 text-xs mt-1 truncate font-medium">{productName}</p>
            
            <div className="flex flex-col gap-2 mt-4">
              <Link 
                href="/cart"
                className="w-full bg-[#7DDA58] text-[#172B3A] text-center py-2 rounded-lg font-bold text-xs hover:bg-[#68c945] transition-colors flex items-center justify-center gap-2"
              >
                Go to Cart
                <ArrowRight className="w-3 h-3" />
              </Link>
              <button 
                onClick={onClose}
                className="w-full text-slate-200 text-[11px] font-medium hover:text-[#00CBE7] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-300 hover:text-white transition-colors h-fit"
            aria-label="Close notification"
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
