"use client";

import { motion } from "framer-motion";

export default function OurOffices() {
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
            <span className="block text-xs tracking-widest uppercase text-[#1b2042]/60 mb-3">
              By Appointment Only
            </span>

            <h2 className="font-playfair text-3xl md:text-4xl tracking-wide text-[#1b2042]">
              OUR OFFICES
            </h2>

            <p className="mt-6 text-[#1b2042]/70 font-montserrat text-lg md:text-lg leading-relaxed max-w-md">
              Wherever you are in the world, our team is at your service,
              ready to arrange a private appointment and guide you
              through your journey with AASHNI.
            </p>

            {/* Locations */}
            <div className="mt-10 flex flex-wrap gap-4">
              <div className="bg-[#1b386f] text-white px-6 py-4 text-sm font-playfair">
                <p className="uppercase tracking-widest text-xs mb-1 font-playfair">Antwerp</p>
                <p className="font-montserrat">+32 484 61 33 94</p>
              </div>

              <div className="bg-[#1b386f] text-white px-6 py-4 text-sm font-playfair">
                <p className="uppercase tracking-widest text-xs mb-1 font-playfair">Dubai</p>
                <p className="font-montserrat">+971 50 382 1580</p> 
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative h-[520px] md:h-[600px] overflow-hidden"
          >
            <img
              src="/images/our-offices.webp"
              alt="Aashni Office Jewellery Display"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
