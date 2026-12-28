"use client";

import React, { useState } from "react";
import { MapPin, X, Navigation } from "lucide-react";

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (location: string) => void;
  currentLocation: string;
}

export default function LocationModal({
  isOpen,
  onClose,
  onSelect,
  currentLocation,
}: LocationModalProps) {
  const [inputValue, setInputValue] = useState("");
  const [isDetecting, setIsDetecting] = useState(false);

  if (!isOpen) return null;

  const handleDetect = () => {
    setIsDetecting(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            const city = data.address.city || data.address.town || data.address.state || "Unknown";
            const postcode = data.address.postcode || "";
            const loc = `${city}${postcode ? ` - ${postcode}` : ""}`;
            onSelect(loc);
            onClose();
          } catch (error) {
            console.error("Location error", error);
          } finally {
            setIsDetecting(false);
          }
        },
        () => setIsDetecting(false)
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-400" />
            Select Delivery Location
          </h2>
          <button
            onClick={onClose}
            className="text-zinc-500 hover:text-white p-1 hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-zinc-400 text-sm">
            Enter a pincode or city to see product availability and delivery timelines.
          </p>

          <div className="relative">
            <input
              type="text"
              placeholder="Enter Pincode or City"
              className="w-full bg-black border border-zinc-700 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && inputValue) {
                  onSelect(inputValue);
                  onClose();
                }
              }}
            />
            <button
              onClick={() => {
                if (inputValue) {
                  onSelect(inputValue);
                  onClose();
                }
              }}
              className="absolute right-2 top-2 bottom-2 bg-yellow-400 text-black px-4 rounded-lg font-bold text-sm hover:bg-yellow-500 transition-colors"
            >
              Apply
            </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-zinc-800"></div>
            <span className="flex-shrink mx-4 text-zinc-600 text-xs uppercase tracking-widest font-bold">
              OR
            </span>
            <div className="flex-grow border-t border-zinc-800"></div>
          </div>

          <button
            onClick={handleDetect}
            disabled={isDetecting}
            className="w-full flex items-center justify-center gap-2 py-3 border border-zinc-700 rounded-xl text-white hover:bg-zinc-800 transition-colors group"
          >
            <Navigation className={`w-4 h-4 text-cyan-400 ${isDetecting ? 'animate-pulse' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'} transition-transform`} />
            {isDetecting ? "Detecting..." : "Use current location"}
          </button>

          <div className="bg-black/40 p-4 rounded-xl border border-zinc-800/50">
            <p className="text-xs text-zinc-500 mb-1">Current selection:</p>
            <p className="text-sm font-medium text-white">{currentLocation}</p>
          </div>
        </div>

        <div className="p-6 bg-zinc-950/50 text-[10px] text-zinc-600 leading-relaxed">
          Your location helps us provide accurate shipping costs and estimated delivery dates for your region.
        </div>
      </div>
    </div>
  );
}
