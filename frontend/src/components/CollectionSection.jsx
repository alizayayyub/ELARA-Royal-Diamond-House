import ProductList from './ProductList';

export default function CollectionSection({ products, onRequestPiece, loading, error, compact = false }) {
  return (
    <section className="collection" id="collection">
      <div className="container">
        <div className="section-heading mb-5">
          <div className="section-label">THE ROYAL COLLECTION</div>
          <h2 className="mt-2">Jewels of Distinction</h2>
          <p>{compact ? 'Explore selected expressions of timeless royal elegance.' : 'Four expressions of timeless royal elegance.'}</p>
        </div>
        <ProductList products={products} onRequestPiece={onRequestPiece} loading={loading} error={error} />
      </div>
    </section>
  );
}
