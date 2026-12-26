import OrderForm from '../components/OrderForm';

export default function AppointmentPage({ formData, onChange, onSubmit, products, message, submitting }) {
  return (
    <section className="appointment" id="appointment">
      <div className="container">
        <div className="section-label">BY PRIVATE INVITATION</div>
        <h2 className="my-3">Begin Your ÉLARA Journey</h2>
        <p className="mb-4">Discover a collection created for those who expect nothing ordinary.</p>
        <OrderForm formData={formData} onChange={onChange} onSubmit={onSubmit} products={products} message={message} submitting={submitting} />
      </div>
    </section>
  );
}
