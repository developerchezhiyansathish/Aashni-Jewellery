"use client";

import { motion } from "framer-motion";

export default function CraftedWithPurpose() {
  return (
    <section className="relative w-full bg-[#1b2042] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 top-0 left-0 w-full h-full">
        <img
          src="/images/ab-banner-aashini.webp"
          alt="Aashini Pattern Background"
          className="w-full h-full object-contain opacity-40 object-top"
        />
      </div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">
        {/* Heading + Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2
            className="font-playfair text-3xl sm:text-4xl md:text-5xl tracking-wide"
            style={{ color: "#d7b56d" }}
          >
            CRAFTED WITH PURPOSE
          </h2>

          <p className="mt-6 text-white/80 font-montserrat text-lg md:text-lg leading-relaxed">
            At AASHNI, jewellery is more than a reflection of visual beauty — it
            is an outcome of thoughtful design and skilled craftsmanship.
          </p>

          <p className="mt-4 text-white/80 font-montserrat text-lg md:text-lg leading-relaxed">
            Every creation begins with intent and is shaped by experienced
            artisans who understand proportion, balance, and detail. From
            sourcing to finishing, each piece is crafted to uphold the highest
            standards of quality and authenticity.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">
          {["one", "two", "three"].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
              className="relative h-[600px] overflow-hidden"
            >
              <img
                src={`/images/craft-image-${item}.webp`}
                alt="Craft Image"
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-20 flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              inline-flex items-center justify-center
              border border-white text-white
              px-10 py-3 text-sm tracking-widest uppercase
              transition hover:bg-white hover:text-black
              max-sm:px-[14px] max-sm:py-[6px] max-sm:text-[12px]
            "
          >
            Diamond Philosophy
          </motion.button>
        </motion.div>
      </div>

      {/* 🔥 Hover Reveal Section */}
      <div className="relative max-w-[1400px] mx-auto px-6 pb-14 max-sm:px-[0px] max-sm:pb-6">
        <motion.div
          whileHover="hover"
          initial="rest"
          animate="rest"
          className="relative overflow-hidden"
        >
          {/* Image */}
          <img
            src="/images/bright-bg.webp"
            alt="Aashni Ring"
            className="w-full object-cover"
          />

          {/* Blue Overlay */}
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: "-100%" },
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 bg-[#1b2042]/70 z-10"
          />
        </motion.div>
        <h2 className="text-white uppercase text-center text-5xl mt-12 font-playfair tracking-wide">
          Bespoke Creations, Crafted for You
        </h2>
      </div>
    </section>
  );
}
