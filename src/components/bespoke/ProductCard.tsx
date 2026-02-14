"use client";

import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function ProductCard({ product }: any) {
  const {
    id,
    title,
    alt,
    imageKey,
    url,
    metadata = {},
  } = product;

  // Format price helper
  const formatPrice = (price: string | number) => {
    if (!price) return null;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(Number(price));
  };

  const category = metadata.jewelryCategory || metadata.category || "Jewellery";
  const price = metadata.price || metadata.discountedPrice;
  const originalPrice = metadata.originalPrice;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group relative cursor-pointer"
    >
      {/* IMAGE CONTAINER */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50 mb-4">
        <img
          src={url}
          alt={alt || title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

        {/* TOP RIGHT WISHLIST */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D4AF37] hover:text-white transition-colors duration-300">
            <Heart size={18} />
          </button>
        </div>

        {/* BOTTOM ACTION BAR (Quick View / Add to Cart) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <button className="w-full bg-white text-black py-3 px-4 text-xs font-montserrat font-medium tracking-widest uppercase hover:bg-[#D4AF37] hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2">
            <Eye size={14} />
            Quick View
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="text-center space-y-2 px-2">
        {/* Category */}
        <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-montserrat">
          {category}
        </p>

        {/* Title */}
        <h3 className="font-playfair text-lg text-[#1b2042] group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-1">
          {title}
        </h3>

        {/* Price */}
        <div className="flex items-center justify-center gap-3 font-montserrat text-sm">
          {price ? (
            <>
              <span className="font-medium text-gray-900">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <span className="text-gray-400 line-through text-xs">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </>
          ) : (
            <span className="text-xs text-gray-400 uppercase tracking-wider">
              Price on Request
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
