"use client";

import { motion } from "framer-motion";

export default function RenownedAteliers() {
  return (
    <section className="w-full bg-black">
      <div className="max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[480px] md:h-[520px] overflow-hidden"
          >
            <img
              src="/images/renowned-ateliers.webp"
              alt="Crafted Across Renowned Ateliers"
              className="w-full h-full object-cover object-bottom"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl tracking-wide text-white">
              CRAFTED ACROSS <br /> RENOWNED ATELIERS
            </h2> 

            <div className="mt-8 space-y-6 text-white/80 font-montserrat text-lg md:text-lg leading-relaxed max-w-xl">
              <p>
                Crafted through a harmony of global expertise, heritage
                craftsmanship, and contemporary design sensibilities.
              </p>

              <p>
                Our ateliers bring together generations of savoir-faire with
                modern precision — ensuring each piece embodies the highest
                standards of artistry, quality, and refinement.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
