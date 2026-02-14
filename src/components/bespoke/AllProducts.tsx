"use client";

import { useEffect, useState, useCallback } from "react";

import { Input } from "@/components/ui/input";
import ProductFilters from "./ProductFilters";
import ProductGrid from "./ProductGrid";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [filters, setFilters] = useState({
    material: "",
    category: "",
    search: "",
  });

  const fetchCategories = useCallback(async () => {
    const res = await fetch("/api/categories");
    const data = await res.json();
    setCategories(data);
  }, []);

  const fetchProducts = useCallback(async () => {
    const params = new URLSearchParams(filters as any).toString();
    const res = await fetch(`/api/products?${params}`);
    const data = await res.json();
    setProducts(data);
  }, [filters]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* LEFT FILTERS */}
          <ProductFilters
            categories={categories}
            filters={filters}
            setFilters={setFilters}
          />

          {/* RIGHT CONTENT */}
          <div className="lg:col-span-3">
            {/* Search Bar */}
            <div className="mb-8 flex justify-end">
              <Input
                placeholder="Search jewellery..."
                className="max-w-md rounded-full px-6 py-3 border-slate-300"
                onChange={(e) =>
                  setFilters({ ...filters, search: e.target.value })
                }
              />
            </div>

            {/* Product Grid */}
            <ProductGrid products={products} />
          </div>
        </div>
      </div>
    </div>
  );
}
