"use client";

export default function ProductFilters({
  categories,
  filters,
  setFilters,
}: any) {
  return (
    <div className="sticky top-24 space-y-8">
      {/* MATERIAL */}
      <div>
        <h4 className="text-xs tracking-widest uppercase mb-4">Jewellery Type</h4>
        {["Gold", "Diamond", "Polki", "Platinum"].map((type) => (
          <label key={type} className="flex items-center gap-2 text-sm mb-2">
            <input
              type="radio"
              name="material"
              checked={filters.material === type}
              onChange={() =>
                setFilters({ ...filters, material: type })
              }
            />
            {type}
          </label>
        ))}
      </div>

      {/* CATEGORY */}
      <div>
        <h4 className="text-xs tracking-widest uppercase mb-4">Category</h4>
        {categories.map((cat: any) => (
          <label key={cat.id} className="flex items-center gap-2 text-sm mb-2">
            <input
              type="radio"
              name="category"
              checked={filters.category === cat.slug}
              onChange={() =>
                setFilters({ ...filters, category: cat.slug })
              }
            />
            {cat.name}
          </label>
        ))}
      </div>

      <button
        onClick={() =>
          setFilters({ material: "", category: "", search: "" })
        }
        className="text-xs text-amber-700 underline"
      >
        Clear all filters
      </button>
    </div>
  );
}
