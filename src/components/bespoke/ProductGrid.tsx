import ProductCard from "./ProductCard";

export default function ProductGrid({ products }: any) {
  if (!products.length) {
    return (
      <p className="text-center text-slate-500">
        No jewellery found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {products.map((product: any) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
