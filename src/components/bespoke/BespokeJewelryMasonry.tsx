"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Heart, Eye, ChevronDown, Search } from "lucide-react";
import { motion } from "framer-motion";
import { signIn, useSession } from "next-auth/react";
import ProductDetailModal from "./ProductDetailModal";

interface JewelryItem {
  id: string;
  url: string;
  title?: string;
  alt?: string;
  metadata?: {
    jewelryCategory?: string;
    purity?: string;
    price?: string;
    originalPrice?: string;
  };
}

const CATEGORIES = [
  { id: "all", label: "All Jewelry" },
  { id: "gold", label: "Gold" },
  { id: "diamond", label: "Diamond" },
  { id: "rings", label: "Rings" },
  { id: "earrings", label: "Earrings" },
  { id: "necklaces", label: "Necklaces" },
  { id: "bracelets", label: "Bracelets" },
  { id: "bangles", label: "Bangles" },
  { id: "pendants", label: "Pendants" },
];

export default function BespokeJewelryMasonry() {
  const { data: session } = useSession();

  const [items, setItems] = useState<JewelryItem[]>([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [liked, setLiked] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/site-images?section=all-jewelry", {
        cache: "no-store",
      });
      const data = await res.json();
      setItems(data.images || []);
    }
    load();
  }, []);

  const filtered = items.filter((item) => {
    const type = item.metadata?.jewelryCategory?.toLowerCase() || "";
    const matchesCategory = category === "all" || type === category;
    const matchesSearch =
      item.title?.toLowerCase().includes(search.toLowerCase()) || false;
    return matchesCategory && matchesSearch;
  });

  const toggleLike = (id: string) => {
    if (!session) {
      signIn("google");
      return;
    }
    setLiked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <section className="px-6 py-12 max-w-[1400px] mx-auto">
      {/* FILTER BAR */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
        {/* CATEGORY DROPDOWN */}
        <div className="relative w-64">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-full flex items-center justify-between border px-4 py-3 text-sm tracking-wide"
          >
            {CATEGORIES.find((c) => c.id === category)?.label}
            <ChevronDown size={16} />
          </button>

          {showDropdown && (
            <div className="absolute z-20 bg-white border w-full mt-1">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setCategory(c.id);
                    setShowDropdown(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* SEARCH */}
        <div className="relative w-full md:w-80">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={16}
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jewelry..."
            className="w-full border pl-10 pr-4 py-3 text-sm"
          />
        </div>
      </div>

      {/* MASONRY GRID */}
      <div className="columns-1 sm:columns-4 lg:columns-4 xl:columns-4 gap-6 space-y-6">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            className="group break-inside-avoid mb-6 cursor-pointer"
          >
            {/* IMAGE CONTAINER */}
            <div className="relative w-full overflow-hidden bg-gray-50">
              <Image
                src={item.url}
                alt={item.alt || item.title || "Jewelry"}
                width={600}
                height={800}
                className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

              {/* TOP RIGHT WISHLIST */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(item.id);
                  }}
                  className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D4AF37] hover:text-white transition-colors duration-300"
                >
                  <Heart
                    size={16}
                    className={
                      liked.includes(item.id)
                        ? "text-red-500 fill-red-500"
                        : "text-current"
                    }
                  />
                </button>
              </div>

              {/* BOTTOM ACTION BAR (Quick View) */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProduct(item);
                    setOpen(true);
                  }}
                  className="w-full bg-white text-black py-3 px-4 text-[10px] font-montserrat font-medium tracking-widest uppercase hover:bg-[#D4AF37] hover:text-white transition-colors shadow-lg flex items-center justify-center gap-2 sm:text-sm md:text-sm lg:text-sm xl:text-sm"
                >
                  <Eye size={14} />
                  Quick View
                </button>
              </div>
            </div>

            {/* TEXT */}
            <div className="py-4 px-2 flex justify-between items-center bg-gray-50">
              {/* Category */}
              {item.metadata?.jewelryCategory && (
                <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-montserrat mb-1">
                  {item.metadata.jewelryCategory}
                </p>
              )}

              {/* Title */}
              <h3 className="font-playfair text-lg text-[#1b2042] group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-1">
                {item.title || "Bespoke Jewelry"}
              </h3>

              {/* Price */}
              {/* {item.metadata?.price && (
                <div className="flex items-center justify-center gap-3 font-montserrat text-sm mt-1">
                   <span className="font-medium text-gray-900">
                    ₹{item.metadata.price}
                  </span>
                  {item.metadata.originalPrice && (
                    <span className="text-gray-400 line-through text-xs">
                      ₹{item.metadata.originalPrice}
                    </span>
                  )}
                </div>
              )} */}
            </div>
          </motion.div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <p className="text-center text-gray-500 mt-20">
          No jewelry found
        </p>
      )}

      {/* PRODUCT MODAL */}
      <ProductDetailModal
        open={open}
        onClose={() => setOpen(false)}
        product={activeProduct}
      />
    </section>
  );
}
