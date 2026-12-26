import OrdersList from '../components/OrdersList';

export default function OrdersPage({ orders, message, loading, onLoadOrders }) {
  return (
    <section className="appointment">
      <div className="container">
        <div className="section-label">ÉLARA CLIENT AREA</div>
        <h2 className="my-3">Submitted Store Requests</h2>
        <p className="mb-4">View the requests saved in the ÉLARA database.</p>
        <button type="button" className="outline-btn" onClick={onLoadOrders} disabled={loading}>
          {loading ? 'LOADING...' : 'LOAD STORE REQUESTS'}
        </button>
        <OrdersList orders={orders} message={message} loading={loading} />
      </div>
    </section>
  );
}
