"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, Heart } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";
import { useState } from "react";
import CustomPieceModel from "./CustomPieceModel";

interface ProductDetailModalProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    title: string;
    description?: string;
    url: string;
    originalPrice?: string;
    metadata?: Record<string, any>;
  };
}

const HIDDEN_KEYS = [
  "publicId",
  "typeCategory",
  "detailedDescription",
  "price",
  "originalPrice",
];

export default function ProductDetailModal({
  open,
  onClose,
  product,
}: ProductDetailModalProps) {
  if (!open) return null;

  const metadataEntries = Object.entries(product.metadata || {})
    .filter(([key, value]) => value !== null && value !== "")
    .filter(([key]) => !HIDDEN_KEYS.includes(key));


  const [openCustomPiece, setOpenCustomPiece] = useState(false);

  const onOpenCustomPiece = () => {
    setOpenCustomPiece(true);
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = `Check out ${product.title} at Aashni!`;

    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`;
        break;
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodeURIComponent(
          text + " " + url
        )}`;
        break;
      case "instagram":
        // Instagram does not have a direct share URL for web.
        // Opening Instagram for the user to post manually.
        shareUrl = "https://www.instagram.com/";
        break;
      default:
        return;
    }

    window.open(shareUrl, "_blank");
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

          {/* CONTENT */}
          <div className="relative overflow-y-auto px-10 py-10">
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 flex items-center justify-center border hover:bg-black hover:text-white transition"
            >
              <X size={16} />
            </button>

            {/* Title */}
            <h1 className="text-3xl font-serif tracking-wide mb-1">
              {product.title}
            </h1>

            {product.description && (
              <p className="text-gray-500 mb-6">{product.description}</p>
            )}

            {/* Price */}
            {product?.metadata?.price && (
              <div className="mb-10">
                <span className="text-3xl font-light text-black">
                  Rs. {product.metadata.price}
                </span>
                {product.metadata.originalPrice && (
                  <span className="ml-4 text-gray-400 line-through">
                    {product.metadata.originalPrice}
                  </span>
                )}
              </div>
            )}

            {/* Specifications */}
            {metadataEntries.length > 0 && (
              <div className="mb-6 m-2">
                <h3 className="text-xs tracking-[0.35em] uppercase text-gray-400 mb-4">
                  Specifications
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                  {metadataEntries.map(([key, value]) => (
                    <SpecRow
                      key={key}
                      label={formatLabel(key)}
                      value={String(value)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="mb-12 mt-0 ml-2">
              <h3 className="text-xs tracking-[0.35em] uppercase text-gray-400 mb-2">
                Description
              </h3>
              <p className="text-sm text-gray-800 font-medium">
                {product.metadata?.detailedDescription}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4 mb-12">
              <button className="w-12 h-12 border flex items-center justify-center hover:bg-black hover:text-white transition">
                <Heart size={18} />
              </button>

              <button
                onClick={onOpenCustomPiece}
                className="flex-1 border py-4 uppercase tracking-widest text-xs bg-black text-white hover:bg-white hover:text-black transition"
              >
                Custom Piece
              </button>
            </div>

            {/* Share */}
            <div>
              <h4 className="text-xs tracking-[0.35em] uppercase text-gray-400 mb-4">
                Share
              </h4>
              <div className="flex gap-6 text-lg text-gray-600">
                <button
                  onClick={() => handleShare("instagram")}
                  className="hover:text-black transition-colors"
                >
                  <FaInstagram />
                </button>
                <button
                  onClick={() => handleShare("facebook")}
                  className="hover:text-black transition-colors"
                >
                  <FaFacebookF />
                </button>
                <button
                  onClick={() => handleShare("whatsapp")}
                  className="hover:text-black transition-colors"
                >
                  <FaWhatsapp />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <CustomPieceModel
        open={openCustomPiece}
        onClose={() => setOpenCustomPiece(false)}
        product={product}
      />
    </AnimatePresence>
  );
}

/* ----------------------------- */

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between border-b border-gray-100 pb-2">
      <span className="text-xs uppercase tracking-widest text-gray-400">
        {label}
      </span>
      <span className="text-sm text-gray-800 font-medium">{value}</span>
    </div>
  );
}

function formatLabel(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());
}
