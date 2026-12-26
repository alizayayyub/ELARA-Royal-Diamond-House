export default function OrdersList({ orders, message, loading }) {
  return (
    <div className="orders-list mt-3">
      {message && <p role="status">{message}</p>}
      {orders.map((order) => (
        <div className="order-row" key={order.id}>
          <strong>Request #{order.id}</strong> — {order.product}
          <br />
          Name: {order.customerName} | Status: {order.status}
        </div>
      ))}
      {!loading && !message && orders.length === 0 && <p>No requests submitted yet.</p>}
    </div>
  );
}
