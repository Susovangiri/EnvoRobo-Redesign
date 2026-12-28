"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Mic, MicOff, ImagePlus, CheckCircle, X, Send } from "lucide-react";
import { products } from "@/lib/products";

interface SpeechRecognitionAlternative {
  transcript: string;
}

interface SpeechRecognitionResult {
  isFinal: boolean;
  0: SpeechRecognitionAlternative;
}

interface SpeechRecognitionEvent {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResult>;
}

interface SpeechRecognitionErrorEvent {
  error: string;
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

// Define Web Speech API types for TypeScript
declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

type ReviewFormData = {
  productId: string;
  rating: number;
  reviewText: string;
  name: string;
  email: string;
};

export default function ReviewPage() {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormData>({
    defaultValues: {
      rating: 0,
    },
  });

  const [isListening, setIsListening] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const rating = useWatch({ control, name: "rating", defaultValue: 0 });

  useEffect(() => {
    // Initialize Web Speech API
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        let finalTranscript = "";

        recognition.onstart = () => {
          // Reset finalTranscript when we start listening
          finalTranscript = getValues("reviewText") || "";
        };

        recognition.onresult = (event: SpeechRecognitionEvent) => {
          let interimTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            const transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              finalTranscript += transcript + " ";
            } else {
              interimTranscript += transcript;
            }
          }
          // Update the form value with combined text
          setValue("reviewText", finalTranscript + interimTranscript, { shouldValidate: true });
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = recognition;
      }
    }
  }, [setValue, getValues]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please try Chrome or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (error) {
        console.error("Error starting speech recognition:", error);
      }
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).map((file) =>
        URL.createObjectURL(file)
      );
      setImages((prev) => [...prev, ...newImages]);
    }
  };

  const removeImage = (indexToRemove: number) => {
    setImages((prev) => {
      const removed = prev[indexToRemove];
      if (removed) {
        URL.revokeObjectURL(removed);
      }
      return prev.filter((_, index) => index !== indexToRemove);
    });
  };

  const onSubmit = async (data: ReviewFormData) => {
    if (data.rating === 0) {
      // Small manual validation check if react-hook-form missed it
      return;
    }
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Submitted Review Data:", { ...data, images });
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] bg-gray-950 flex flex-col items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-900 p-8 md:p-12 rounded-3xl border border-gray-800 text-center max-w-md w-full shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <CheckCircle className="w-24 h-24 text-emerald-500 mx-auto mb-6" />
          </motion.div>
          <h2 className="text-3xl font-extrabold text-white mb-4">Thank You!</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Your review has been successfully submitted. We deeply appreciate your time and feedback!
          </p>
          <button
            onClick={() => {
              setIsSuccess(false);
              setValue("rating", 0);
              setValue("reviewText", "");
              setValue("name", "");
              setValue("email", "");
              setValue("productId", "");
              setImages([]);
            }}
            className="w-full bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-xl font-bold transition-colors"
          >
            Submit Another Review
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            Share Your Feedback
          </h1>
          <p className="text-gray-400 text-lg">
            We value your opinion. Let us know how we did!
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900 rounded-3xl border border-gray-800 shadow-2xl overflow-hidden"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 sm:p-10 space-y-8">
            {/* Product Selection */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-300">
                Which product are you reviewing?
              </label>
              <div className="relative">
                <select
                  {...register("productId")}
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all appearance-none"
                >
                  <option value="">Select a product (Optional)</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                  <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
              </div>
            </div>

            {/* Rating */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-300">
                Overall Rating <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setValue("rating", star, { shouldValidate: true })}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-10 h-10 transition-colors duration-300 ${
                        star <= rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-700 hover:text-gray-600"
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
              {rating === 0 && (
                <p className="text-red-400 text-sm mt-2">Please select a star rating.</p>
              )}
            </div>

            {/* Review Text with Speech to Text */}
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <label className="block text-sm font-semibold text-gray-300">
                  Your Review <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`flex items-center gap-2 text-sm px-4 py-2 rounded-full transition-all font-medium shadow-md ${
                    isListening
                      ? "bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-700"
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {isListening ? "Stop Dictation" : "Voice Typing"}
                </button>
              </div>
              <textarea
                {...register("reviewText", { required: true })}
                rows={5}
                placeholder="What did you like or dislike?"
                className={`w-full bg-gray-950 border rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all resize-y ${errors.reviewText ? 'border-red-500/50' : 'border-gray-700'}`}
              />
              {errors.reviewText && (
                <p className="text-red-400 text-sm">Review text is required.</p>
              )}
            </div>

            {/* Image Upload */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-gray-300">
                Attach Photos (Optional)
              </label>
              <div className="flex flex-wrap gap-4 pt-2">
                <AnimatePresence>
                  {images.map((img, idx) => (
                    <motion.div 
                      key={idx} 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="relative group w-24 h-24 rounded-2xl overflow-hidden border border-gray-700 shadow-md"
                    >
                      <Image src={img} alt="preview" fill unoptimized className="object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm"
                      >
                        <X className="text-white w-8 h-8" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                <label className="w-24 h-24 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-600 hover:border-cyan-500 rounded-2xl cursor-pointer bg-gray-950 hover:bg-gray-900 transition-all text-gray-400 hover:text-cyan-400 shadow-md">
                  <ImagePlus className="w-7 h-7" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Add Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            </div>

            {/* User Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-800">
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-300">
                  Name (Optional)
                </label>
                <input
                  {...register("name")}
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
                />
              </div>
              <div className="space-y-3">
                <label className="block text-sm font-semibold text-gray-300">
                  Email (Optional)
                </label>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-gray-950 border border-gray-700 rounded-xl px-5 py-4 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="w-full flex items-center justify-center gap-3 bg-linear-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-lg py-5 rounded-xl shadow-xl shadow-cyan-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <div className="w-7 h-7 border-4 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Submit Review <Send className="w-5 h-5" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
