"use client";

import { motion } from "framer-motion";

export default function VisionToHeirloom() {
  return (
    <section className="w-full bg-[#f5f6f8]">
      <div className="max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl tracking-wide text-[#1b2042]">
              FROM VISION TO HEIRLOOM
            </h2>

            <div className="mt-8 space-y-6 text-[#1b2042]/70 font-montserrat text-lg md:text-lg leading-relaxed max-w-xl">
              <p>
                Rare diamonds and gemstones are carefully sourced, designs are
                refined with precision, and every detail is handcrafted by
                expert artisans.
              </p>

              <p>
                The result is a distinctive piece of fine jewellery, made to
                endure and meant only for you.
              </p>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[480px] md:h-[520px] overflow-hidden"
          >
            <img
              src="/images/vision-heirloom.webp"
              alt="From Vision to Heirloom"
              className="w-full h-full object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
