import { Link } from 'react-router-dom';
import CollectionSection from '../components/CollectionSection';

export default function HomePage({ products, onRequestPiece, loading, error }) {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-8">
              <div className="hero-content">
                <div className="crown mb-3">♛</div>
                <div className="eyebrow mb-3">THE ROYAL ART OF RARE BEAUTY</div>
                <h1 className="mb-4">Crafted BY ALIZAY AYYUB<br />for <span>Royalty.</span></h1>
                <p className="mb-4">Discover extraordinary diamonds transformed into timeless masterpieces. Where emerald elegance meets royal gold and every jewel carries a story worth remembering.</p>
                <div className="d-flex flex-wrap gap-2">
                  <Link to="/collection" className="gold-filled">EXPLORE THE COLLECTION</Link>
                  <Link to="/appointment" className="outline-btn">PRIVATE VIEWING</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-caption">ÉLARA BY ALIZAY AYYUB • EST. 1926 • ROYAL DIAMOND HOUSE</div>
      </section>

      <section className="intro">
        <div className="container">
          <div className="ornament mb-3">✦</div>
          <h2>Where <span>Brilliance</span> Becomes Legacy</h2>
          <p className="mt-3 mx-auto">ÉLARA BY ALIZAY AYYUB creates exceptional jewelry for extraordinary moments. Every creation is inspired by royal craftsmanship, refined through modern design, and finished with an uncompromising attention to detail.</p>
        </div>
      </section>

      <CollectionSection products={products} onRequestPiece={onRequestPiece} loading={loading} error={error} compact />

      <section className="royal" id="royal">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-12 col-lg-6"><div className="royal-image"><img src="https://images.pexels.com/photos/7541807/pexels-photo-7541807.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Royal Jewelry Collection" /></div></div>
            <div className="col-12 col-lg-6">
              <div className="royal-content">
                <div className="section-label">THE MAHARAJA COLLECTION</div>
                <h2 className="my-3">A Legacy<br />in Every <span>Stone.</span></h2>
                <p className="mb-4">Inspired by the grandeur of royal courts, this collection combines deep emerald tones, warm gold and exceptional diamonds into pieces designed to become heirlooms.</p>
                <div className="royal-feature d-flex gap-3 py-3"><strong>01</strong><div><h5 className="mb-1">Rare Natural Diamonds</h5><p className="mb-0">Selected for exceptional brilliance and character.</p></div></div>
                <div className="royal-feature d-flex gap-3 py-3"><strong>02</strong><div><h5 className="mb-1">Royal Craftsmanship</h5><p className="mb-0">Every detail refined by skilled artisans.</p></div></div>
                <div className="royal-feature d-flex gap-3 py-3"><strong>03</strong><div><h5 className="mb-1">Designed for Generations</h5><p className="mb-0">Timeless pieces created to become family heirlooms.</p></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="quality" id="quality">
        <div className="container">
          <div className="section-label">OUR FOUR C'S</div>
          <h2 className="mt-2">The Language of Diamonds</h2>
          <p className="quality-intro mb-5">Four characteristics define every extraordinary diamond.</p>
          <div className="row g-4">
            <div className="col-12 col-sm-6 col-lg-3"><div className="quality-card"><div className="quality-letter">C</div><h4>Cut</h4><p>Precision that determines how beautifully a diamond captures and reflects light.</p></div></div>
            <div className="col-12 col-sm-6 col-lg-3"><div className="quality-card"><div className="quality-letter">C</div><h4>Clarity</h4><p>The natural characteristics that make every diamond beautifully individual.</p></div></div>
            <div className="col-12 col-sm-6 col-lg-3"><div className="quality-card"><div className="quality-letter">C</div><h4>Color</h4><p>Carefully selected tones that reveal the diamond's natural character.</p></div></div>
            <div className="col-12 col-sm-6 col-lg-3"><div className="quality-card"><div className="quality-letter">C</div><h4>Carat</h4><p>The weight of a diamond, measured with exact precision.</p></div></div>
          </div>
        </div>
      </section>

      <section className="quote" id="story">
        <div className="container"><div className="quote-box mx-auto">
          <div className="section-label">THE ÉLARA PHILOSOPHY</div>
          <h2 className="my-4">“True luxury is not what shines the brightest. It is what remains unforgettable.”</h2>
          <p>From the first sketch to the final polish, every ÉLARA creation is shaped with patience, precision and purpose.</p>
        </div></div>
      </section>

      <section className="experience">
        <div className="container"><div className="row align-items-center g-4">
          <div className="col-12 col-lg-6"><div className="experience-image"><img src="https://images.pexels.com/photos/10293692/pexels-photo-10293692.jpeg?auto=compress&cs=tinysrgb&w=1600" alt="Luxury Jewelry Experience" /></div></div>
          <div className="col-12 col-lg-6"><div className="experience-content">
            <div className="section-label">THE ÉLARA EXPERIENCE</div>
            <h2 className="my-3">Luxury,<br />Made Personal.</h2>
            <p>Enter a world designed around you. Our private consultations allow you to explore exceptional diamonds, discover bespoke designs and select a jewel worthy of your story.</p>
            <ul className="experience-list p-0 mt-4 mb-0"><li>Private Diamond Consultation</li><li>Bespoke Jewelry Design</li><li>Personal Collection Viewing</li><li>Certified Diamond Selection</li></ul>
            <Link to="/appointment" className="gold-filled mt-4">BOOK A PRIVATE VIEWING</Link>
          </div></div>
        </div></div>
      </section>
    </>
  );
}
