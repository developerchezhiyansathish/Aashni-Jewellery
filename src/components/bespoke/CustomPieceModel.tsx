"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import toast from "react-hot-toast";

interface ProductDetailModalProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    title: string;
    url: string;
  };
}

export default function CustomPieceModel({
  open,
  onClose,
  product,
}: ProductDetailModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    whatsapp: "",
    address: "",
    dob: "",
    email: "",
    anniversary: "",
  });

  if (!open) return null;

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/custom-piece", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, productTitle: product.title }),
    });

    setLoading(false);
    if (res.ok) {
      toast.success("Request Sent Successfully!");
      onClose();
    } else {
      toast.error("Something went wrong!");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-6 md:inset-10 bg-white grid grid-cols-1 md:grid-cols-2 overflow-hidden"
        >
          {/* IMAGE */}
          <div className="relative bg-[#f7f7f7] flex items-center justify-center">
            <Image
              src={product.url}
              alt={product.title}
              fill
              className="object-contain p-10"
            />
          </div>

          {/* FORM SECTION */}
          <div className="relative overflow-y-auto px-10 py-10">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center border hover:bg-black hover:text-white transition"
            >
              <X size={16} />
            </button>

            <h1 className="text-3xl font-serif tracking-wide mb-8">
              Custom Piece Request
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">

              <Input name="name" placeholder="Full Name *" required onChange={handleChange} />
              <Input name="phone" placeholder="Phone Number *" required onChange={handleChange} />
              <Input name="whatsapp" placeholder="WhatsApp Number *" required onChange={handleChange} />
              <Input name="address" placeholder="Address *" required onChange={handleChange} />
              <label htmlFor="dob" className="text-sm text-gray-800 font-medium">Date of Birth *</label>
              <Input name="dob" type="date" required onChange={handleChange} />
              {/* Optional */}
              <Input name="email" type="email" placeholder="Email (Optional)" onChange={handleChange} />
              <label htmlFor="anniversary" className="text-sm text-gray-800 font-medium">Wedding Anniversary (Optional)</label>
              <Input name="anniversary" type="date" onChange={handleChange} />

              <button
                type="submit"
                disabled={loading}
                className="w-full border py-4 uppercase tracking-widest text-xs bg-black text-white hover:bg-white hover:text-black transition"
              >
                {loading ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* Reusable Input */
function Input(props: any) {
  return (
    <input
      {...props}
      className="w-full border px-4 py-3 text-sm focus:outline-none focus:border-black transition mt-0 mb-0"
    />
  );
}
