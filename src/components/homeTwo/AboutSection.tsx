"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="relative w-full bg-[#1b2042] overflow-hidden">
      {/* Top Pattern Background */}
      <div className="absolute top-0 left-0 w-full h-[180px] opacity-30">
        <img
          src="images/ab-banner-aashini.webp"
          alt="Pattern Background"
          className="object-cover"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-32 max-sm:px-[10px] max-sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-full h-[570px] md:h-[570px]"
          >
            <img
              src="images/ab-image.webp"
              alt="Aashni Jewellery"
              className="object-cover w-full h-full"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-white font-playfair text-3xl sm:text-4xl md:text-5xl lg:text-6xl sm:leading-8 lg:leading-tight">
              JEWELLERY BEYOND ADORNMENT
            </h2>

            <div className="mt-8 space-y-6 text-white/80 font-montserrat text-sm md:text-base lg:text-lg leading-relaxed">
              <p>
                At AASHNI, jewellery is not created to follow trends. It is
                crafted to honour moments, memories, and meaning.
              </p>

              <p>
                Rooted in heritage and refined through modern sensibilities,
                every AASHNI creation reflects a balance of elegance, precision,
                and emotional depth — designed to remain relevant across
                generations.
              </p>
            </div>

            {/* CTA */}
            <Link href="/bespoke-jewellery">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="
                mt-10 inline-flex items-center justify-center
                border border-white text-white
                px-10 py-3 text-sm tracking-widest uppercase
                transition hover:bg-white hover:text-black
                max-sm:px-[12px] max-sm:py-[6px] max-sm:text-[12px]
              "
            >
              Explore
            </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
      <div className="max-w-[1400px] w-full mx-auto px-6 py-12 max-sm:px-[10px] max-sm:py-16 flex justify-center items-center gap-10">
        <div className="w-[50%]">
          <motion.img
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            src="images/About-slider-section-two.webp"
            alt="Decorative Element"
            className="w-full"
          />
        </div>
        <div className="w-[50%]">
          <motion.img
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            viewport={{ once: true }}
            src="images/About-slider-section.webp"
            alt="Decorative Element"
            className="w-full"
          />
        </div>
      </div>
    </section>
  );
}
