"use client";

import { motion } from "framer-motion";

export default function IntimateCraftsmanship() {
  return (
    <section className="w-full bg-[#f5f6f8]">
      <div className="max-w-[1400px] mx-auto px-6 py-28 max-sm:px-[10px] max-sm:py-20">

        {/* Heading + Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl tracking-wide text-[#1b2042]">
            AN INTIMATE EXPRESSION OF RARE CRAFTSMANSHIP
          </h2>

          <p className="mt-8 text-[#1b2042]/70 font-montserrat text-lg md:text-lg leading-relaxed">
            At AASHNI, jewellery is deeply personal — a reflection of the moments
            that shape your story and the emotions you choose to hold close.
            Rooted in artisanal mastery, every creation is born from an intimate
            dialogue between your vision and our craftsmanship. Here, emotion,
            meaning, and design come together in perfect harmony — resulting in
            jewellery that is as timeless as it is personal.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Image 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[600px] overflow-hidden"
          >
            <img
              src="/images/intimate-1.webp"
              alt="Aashni Jewellery Portrait 1"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Image 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[600px] overflow-hidden"
          >
            <img
              src="/images/intimate-2.webp"
              alt="Aashni Jewellery Portrait 2"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Image 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[600px] overflow-hidden"
          >
            <img
              src="/images/intimate-3.webp"
              alt="Aashni Jewellery Portrait 3"
              className="w-full h-full object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
