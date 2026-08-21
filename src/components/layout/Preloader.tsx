"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    // 2-second approximate duration
    const totalDuration = 2000;
    const intervalTime = 20; // update every 20ms
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(100, Math.floor((currentStep / steps) * 100));
      
      // Add slight easing to the counter (slow down near end)
      if (currentProgress > 80 && Math.random() > 0.7) {
        // Skip some updates to simulate loading
      } else {
        setProgress(currentProgress);
      }

      if (currentStep >= steps) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => setIsComplete(true), 300); // slight pause at 100%
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090909]"
        >
          <div className="relative flex flex-col items-center">
            {/* Monogram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-8xl md:text-[10rem] font-bold font-grotesk tracking-tighter text-[#F1EFE8] leading-none mb-8"
            >
              MF<span className="text-[#FF4D1C]">.</span>
            </motion.div>

            {/* Percentage */}
            <motion.div 
              className="text-lg font-mono text-[#92928D]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {String(progress).padStart(3, "0")}%
            </motion.div>

            {/* Orange Detail (Loading line) */}
            <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-48 h-[1px] bg-[#171717] overflow-hidden">
              <motion.div
                className="h-full bg-[#FF4D1C]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
