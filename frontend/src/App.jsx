import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import AppointmentPage from './pages/AppointmentPage';
import OrdersPage from './pages/OrdersPage';
import NotFoundPage from './pages/NotFoundPage';

const API = import.meta.env.VITE_API_URL || '/api';
const emptyForm = { customerName: '', email: '', phone: '', product: '', message: '' };

export default function App() {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productsError, setProductsError] = useState('');
  const [formData, setFormData] = useState(emptyForm);
  const [orderMessage, setOrderMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orders, setOrders] = useState([]);
  const [ordersMessage, setOrdersMessage] = useState('Select LOAD STORE REQUESTS to view saved requests.');
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API + '/products');
        if (!response.ok) throw new Error('Products could not be loaded.');
        setProducts(await response.json());
      } catch (error) {
        setProductsError('Could not load the collection. Please make sure the backend and database are running.');
      } finally {
        setLoadingProducts(false);
      }
    }
    loadProducts();
  }, []);

  function handleFormChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  function handleRequestPiece(productName) {
    setFormData((previous) => ({ ...previous, product: productName }));
    setOrderMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setOrderMessage('Submitting your request...');
    try {
      const response = await fetch(API + '/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-store-access': 'elara' },
        body: JSON.stringify(formData)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Request could not be submitted.');
      setOrderMessage('Thank you! Your request #' + result.id + ' has been submitted. Status: ' + result.status);
      setFormData(emptyForm);
    } catch (error) {
      setOrderMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  async function loadOrders() {
    setLoadingOrders(true);
    setOrdersMessage('');
    try {
      const response = await fetch(API + '/orders');
      if (!response.ok) throw new Error('Orders could not be loaded.');
      const data = await response.json();
      setOrders(data);
      if (data.length === 0) setOrdersMessage('No requests submitted yet.');
    } catch (error) {
      setOrdersMessage('Could not load requests. Please check the backend server.');
    } finally {
      setLoadingOrders(false);
    }
  }

  const pageData = {
    products,
    onRequestPiece: handleRequestPiece,
    loading: loadingProducts,
    error: productsError
  };

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage {...pageData} />} />
          <Route path="/collection" element={<CollectionPage {...pageData} />} />
          <Route path="/appointment" element={<AppointmentPage formData={formData} onChange={handleFormChange} onSubmit={handleSubmit} products={products} message={orderMessage} submitting={submitting} />} />
          <Route path="/orders" element={<OrdersPage orders={orders} message={ordersMessage} loading={loadingOrders} onLoadOrders={loadOrders} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
