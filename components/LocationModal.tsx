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
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [detectedCoords, setDetectedCoords] = useState<{
    lat: number;
    lon: number;
    label: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleDetect = () => {
    setErrorMsg(null);
    if (!("geolocation" in navigator)) {
      setErrorMsg("Geolocation is not supported by your browser.");
      return;
    }

    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
          );
          if (!res.ok) throw new Error("Failed to fetch location");
          const data = await res.json();
          const addr = data?.address ?? {};
          const city =
            addr.city ||
            addr.town ||
            addr.village ||
            addr.suburb ||
            addr.state_district ||
            addr.state ||
            "Current Location";
          const postcode = addr.postcode || "";
          const loc = `${city}${postcode ? ` - ${postcode}` : ""}`;
          onSelect(loc);
          onClose();
        } catch {
          setErrorMsg("Could not fetch address. Please enter your pincode or city.");
        } finally {
          setIsDetecting(false);
        }
      },
      (err) => {
        setIsDetecting(false);
        setDetectedCoords({
          lat: 28.6139,
          lon: 77.209,
          label: currentLocation || "New Delhi - 110001",
        });
        if (err.code === err.PERMISSION_DENIED) {
          setErrorMsg("Location permission denied in browser — showing map with current selection.");
        } else {
          setErrorMsg("Unable to detect GPS — showing map with current selection.");
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0F1E2A]/80 backdrop-blur-sm">
      <div className="bg-[#172B3A] border border-[#00CBE7]/30 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl shadow-[#172B3A]/50 animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#7DDA58]" />
            Select Delivery Location
          </h2>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-slate-200 text-sm">
            Enter a pincode or city to see product availability and delivery timelines.
          </p>

          <div className="relative">
            <input
              type="text"
              placeholder="Enter Pincode or City"
              className="w-full bg-[#0F1E2A] border border-white/15 rounded-xl py-3 px-4 pr-24 text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00CBE7] focus:ring-1 focus:ring-[#00CBE7] transition-all"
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
              className="absolute right-2 top-2 bottom-2 bg-[#7DDA58] text-[#172B3A] px-4 rounded-lg font-bold text-sm hover:bg-[#68c945] transition-colors"
            >
              Apply
            </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink mx-4 text-slate-300 text-xs uppercase tracking-widest font-bold">
              OR
            </span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>

          <button
            onClick={handleDetect}
            disabled={isDetecting}
            className="w-full flex items-center justify-center gap-2 py-3 border border-[#00CBE7]/30 bg-white/5 rounded-xl text-white font-medium hover:bg-white/10 transition-colors group disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Navigation className={`w-4 h-4 text-[#00CBE7] ${isDetecting ? 'animate-pulse' : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'} transition-transform`} />
            {isDetecting ? "Detecting..." : "Use current location"}
          </button>

          {errorMsg && (
            <p className="text-xs text-rose-400 text-center -mt-3">
              {errorMsg}
            </p>
          )}

          <div className="bg-[#0F1E2A]/80 p-4 rounded-xl border border-white/10">
            <p className="text-xs text-slate-300 mb-1">Current selection:</p>
            <p className="text-sm font-semibold text-white">{currentLocation}</p>
          </div>
        </div>

        <div className="p-6 bg-[#0F1E2A]/60 border-t border-white/10 text-xs text-slate-300 leading-relaxed">
          Your location helps us provide accurate shipping costs and estimated delivery dates for your region.
        </div>
      </div>
    </div>
  );
}
