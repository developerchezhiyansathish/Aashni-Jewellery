"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LegacyOfTrust() {
  return (
    <section className="w-full bg-[#f5f6f8]">
      <div className="max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-[#1b386f] font-playfair text-3xl md:text-4xl tracking-wide">
              A LEGACY OF TRUST
            </h2>

            <div className="mt-8 space-y-6 text-[#1b2042]/80 font-montserrat text-lg md:text-lg leading-relaxed max-w-xl">
              <p>
                AASHNI is founded on values passed down through generations —
                integrity, patience, and respect for craftsmanship.
              </p>

              <p>
                We believe true luxury lies not in excess, but in authenticity.
                Every AASHNI creation carries the responsibility of becoming
                part of someone’s life story.
              </p>
            </div>

            <Link href="/about-aashni">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}  
              className="
                mt-10 inline-flex items-center justify-center
                border border-[#1b386f] text-[#1b386f]
                px-10 py-3 text-sm tracking-widest uppercase
                transition hover:bg-[#1b386f] hover:text-white
                max-sm:px-[14px] max-sm:py-[6px] max-sm:text-[12px]
              "
            >
              About Us
            </motion.button>
            </Link>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[600px] md:h-[600px] overflow-hidden"
          >
            <img
              src="/images/lagecy-section.webp"
              alt="Aashni Craftsmanship"
              className="w-full h-full object-cover grayscale"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
