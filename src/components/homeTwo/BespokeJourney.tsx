"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function BespokeJourney() {
  return (
    <section className="w-full bg-[#1b2042]">
      <div className="max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[600px] md:h-[857px] overflow-hidden"
          >
            <video
              src="images/rotation-video-ring.mp4"
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            ></video>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span className="block text-white/60 text-xs tracking-widest uppercase mb-3">
              Bespoke Jewellery
            </span>

            <h2 className="text-white font-playfair text-3xl md:text-4xl tracking-wide">
              BEGIN YOUR AASHNI JOURNEY
            </h2>

            <p className="mt-6 text-white/80 font-montserrat text-lg md:text-lg leading-relaxed max-w-xl">
              Discover jewellery crafted with intention — designed to endure in
              beauty, sentiment, and significance.
            </p>
            <Link href="/contact-us">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                mt-10 inline-flex items-center justify-center
                border border-white text-white
                px-10 py-3 text-sm tracking-widest uppercase
                transition hover:bg-white hover:text-black
                max-sm:px-[14px] max-sm:py-[6px] max-sm:text-[12px]
              "
            >
              Book a Private Appointment
            </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
