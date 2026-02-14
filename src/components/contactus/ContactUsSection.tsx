"use client";

import { motion } from "framer-motion";

export default function ContactUsSection() {
  return (
    <section className="w-full bg-[#f5f6f8]">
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
              src="/images/contact-jewellery.webp"
              alt="Aashni Jewellery Bracelet"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <span className="block text-xs tracking-widest uppercase text-[#1b2042]/60 mb-3">
              Get in Touch
            </span>

            <h2 className="font-playfair text-3xl md:text-4xl tracking-wide text-[#1b2042]">
              CONTACT US
            </h2>

            <p className="mt-6 text-[#1b2042]/70 font-montserrat text-lg md:text-lg leading-relaxed max-w-md">
              For any enquiry or further information, our team is available to
              assist you.
            </p>

            <div className="mt-6 text-sm font-playfair text-[#1b2042]">
              <p className="mb-1 font-medium">Sales Inquiries:</p>
              <a
                href="mailto:admin@aashni.co.in"
                className="underline hover:text-[#1b386f] transition"
              >
                admin@aashni.co.in
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
