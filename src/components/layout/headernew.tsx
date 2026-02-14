"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSession } from "next-auth/react";
import { LogIn, Router, UserCircle } from "lucide-react";
import { LuUser, LuUserPlus } from "react-icons/lu";
import { useRouter } from "next/navigation";

const navItems = [
  { name: "Bespoke Jewellery", href: "bespoke-jewellery" },
  { name: "Diamond Philosophy", href: "philosophy" },
  { name: "About Us", href: "about-aashni" },
  { name: "Contact Us", href: "contact-us" },
];

export default function HeaderNew() {
  const router = useRouter();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHomepage = () => {
    router.push("/"); 
  };

  return (
    <>
      {/* Header */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 bg-[#1b386f]
          ${scrolled ? "shadow-xl backdrop-blur bg-[#1b386f]/95" : "bg-[#1b386f]"}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 py-6 flex items-center justify-between max-sm:px-[10px]">
          {/* Logo */}
          <img
            onClick={handleHomepage}
            src="/images/logo-aashini.webp"
            alt="Aashni Logo"
            className="w-32 lg:w-52 cursor-pointer"
          />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="relative"
              >
                <Link
                  href={item.href}
                  className="text-white text-sm tracking-wider uppercase"
                >
                  {item.name}
                </Link>

                <motion.span
                  variants={{
                    rest: { width: 0 },
                    hover: { width: "100%" },
                  }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="absolute left-0 -bottom-1 h-[1px] bg-[#d4af37]"
                />
              </motion.div>
            ))}

            {/* Login / Profile Icon (DESKTOP) */}
            <Link
              href={session ? "/account" : "/login"}
              className="ml-4 text-white hover:text-[#d4af37] transition"
              aria-label="Account"
            >
              {session ? (
                <UserCircle size={26} />
              ) : (
                <LuUser size={18} color="#f5f5f5" />
              )}
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="lg:hidden flex flex-col gap-1"
            aria-label="Open Menu"
          >
            <span className="w-6 h-[2px] bg-white" />
            <span className="w-6 h-[2px] bg-white" />
            <span className="w-6 h-[2px] bg-white" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-[#1b386f] flex flex-col items-center justify-center gap-8"
          >
            {navItems.map((item) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-lg tracking-widest uppercase"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}

            {/* Login / Profile (MOBILE) */}
            <Link
              href={session ? "/account" : "/login"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-white text-lg tracking-widest uppercase"
            >
              {session ? (
                <>
                  <UserCircle size={26} />
                  My Account
                </>
              ) : (
                <>
                  <LogIn size={24} />
                  Login
                </>
              )}
            </Link>

            <button
              onClick={() => setMenuOpen(false)}
              className="mt-10 text-sm tracking-widest text-white/70"
            >
              CLOSE
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-[80px]" />
    </>
  );
}
