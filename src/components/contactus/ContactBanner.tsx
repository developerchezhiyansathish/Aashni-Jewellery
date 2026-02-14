"use client";

import React from "react";
import { motion } from "framer-motion";

const ContactBanner = () => {
  return (
    <div className="w-full h-[520px] sm:h-[600px] lg:h-[720px] bg-black flex items-end justify-center relative pb-14 overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="images/contactbanner.webp"
          alt="contact banner"
          className="w-full h-full object-cover opacity-50"
        />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4"
      >
        <h1 className="text-sm sm:text-base font-light font-playfair uppercase text-white tracking-widest">
          Contact Us
        </h1>

        <h5 className=" mt-2 text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-light font-playfair uppercase text-white leading-tight">
         Where Vision Meets Mastery
        </h5>
      </motion.div>
    </div>
  );
};

export default ContactBanner;


