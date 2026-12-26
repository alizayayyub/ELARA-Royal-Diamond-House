import ProductCard from './ProductCard';

export default function ProductList({ products, onRequestPiece, loading, error }) {
  if (loading) return <p className="text-center">Loading the ÉLARA collection...</p>;
  if (error) return <p className="text-center" role="alert">{error}</p>;
  if (products.length === 0) return <p className="text-center">No products are available yet.</p>;

  return (
    <div className="row g-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onRequestPiece={onRequestPiece} />
      ))}
    </div>
  );
}
