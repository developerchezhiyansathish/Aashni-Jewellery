"use client";

import { motion } from "framer-motion";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f10] text-white">
      {/* Top Footer */}
      <div className="max-w-[1400px] mx-auto px-6 py-20 max-sm:px-[10px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <img
              src="/images/logo-aashini.webp"
              alt="Aashni Logo"
              className="w-32 lg:w-52"
            />
          </motion.div>

          {/* Explore */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs tracking-widest uppercase text-white/60 mb-6">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about-aashni">About Us</Link>
              </li>
              <li>
                <Link href="/bespoke-jewellery">Bespoke Jewellery</Link>
              </li>
              <li>
                <Link href="/diamond-philosophy">Diamond Philosophy</Link>
              </li>
              <li>
                <Link href="/contact-us">Contact Us</Link>
              </li>
            </ul>
          </motion.div>

          {/* Follow Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs tracking-widest uppercase text-white/60 mb-6">
              Follow Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="flex items-center gap-2">
                  <FaInstagram size={20} /> Instagram
                </Link>
              </li>
              <li>
                <Link href="#" className="flex items-center gap-2">
                  <FaWhatsapp size={20} /> WhatsApp
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-xs tracking-widest uppercase text-white/60 mb-6">
              Sign up to receive e-mail updates
            </h3>

            <form className="flex items-center border border-white/40">
              <input
                type="email"
                placeholder=""
                className="bg-[#bfb3a6] text-black px-4 py-3 w-full outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 text-xs tracking-widest uppercase border-l border-white/40 hover:bg-white hover:text-black transition"
              >
                Submit
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-6 py-6 max-sm:px-[10px] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/60">
          <span>© 2026 Aashni Jewellery. All rights reserved.</span>

          <span>
            Developed by{" "}
            <a
              href="https://drig.digital"
              target="_blank"
              className="underline hover:text-white transition"
            >
              Drig Digital
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
