"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "700"] });

export default function Hero() {
  return (
    <section className={`${outfit.className} w-full bg-white flex flex-col items-center justify-center text-center px-4 py-5 md:py-5`}>
      {/* Headline */}
     <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-black text-4xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-5xl"
>
  Welcome To A{" "}
  <span className="text-[#a61274]">New</span>
  <br />
  Beginning
</motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-gray-600 text-lg md:text-xl mt-6 max-w-2xl"
      >
        Rohi is a young and vibrant ministry. United by one passion, we nurture, support and inspire one another as we pursure our divine destinies.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row gap-4"
      >
        <button className="bg-black text-white px-8 py-3 rounded-full text-base font-medium hover:bg-gray-900 transition-colors">
          Journey Here
        </button>
        <button className="border border-black text-black px-8 py-3 rounded-full text-base font-medium hover:bg-gray-50 transition-colors">
          About Rohi
        </button>
      </motion.div>

      {/* Awards Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-8"
      >
        <div className="bg-gradient-to-r from-[#a61274] to-[#dba833] text-white px-6 py-2 rounded-full text-sm font-medium inline-flex items-center gap-2">
  <span>👨‍👩‍👧‍👦</span>
  Your family church
</div>
      </motion.div>

      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-14 w-full max-w-6xl overflow-hidden rounded-2xl shadow-2xl"
      >
        <Image
          src="/rgmm.jpg"
          alt="rgm"
          width={1600}
          height={900}
          className="w-full h-auto object-cover"
          priority
        />
      </motion.div>
    </section>
  );
}