"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function SecondHero() {
  return (
    <section className="relative w-full h-[85vh] md:h-screen overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        {/* Dummy video – replace later */}
        <source
          src="https://www.pexels.com/download/video/6761622/"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 w-full max-sm:px-[10px]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="max-w-full"
          >
            {/* Heading */}
            <h2 className="text-white font-light font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl leading-[1.1] tracking-wide">
              WHERE ELEGANCE <br />
              MEETS ETERNITY
            </h2>

            {/* Description */}
            <p className="text-white/80 mt-6 font-montserrat text-sm md:text-base lg:text-[28px] xl:text-[28px] lg:leading-8 xl:leading-9">
              Fine jewellery crafted with timeless design, masterful<br />
              craftsmanship, and enduring value.
            </p>

            {/* CTA */}
            <Link href="/bespoke-jewellery">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-10 inline-flex items-center justify-center
                         border border-white text-white
                         px-10 py-3 text-sm tracking-widest uppercase
                         transition hover:bg-white hover:text-black max-sm:px-[10px] max-sm:py-[5px] max-sm:text-[12px] max-sm:mt-[24px]"
              >
                Explore Bespoke Collections
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
