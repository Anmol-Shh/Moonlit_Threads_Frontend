import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiCheckCircle, FiShoppingBag, FiHome, FiTruck } from "react-icons/fi";
import Header from "../components/Header";
import Footer from "../components/Footer";

const OrderSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);

  useEffect(() => {
    if (order) return;

    const fetchLatestOrder = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/orders`);
        const latest = res.data?.orders?.[0] || null;
        setOrder(latest);
      } catch (err) {
        console.error("Error loading order details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestOrder();
  }, [order]);

  return (
    <>
      <Header />
      <div
        className="change-cursor min-h-screen bg-[var(--color-light-beige)] py-12 px-4 sm:px-6 lg:px-8"
        data-cursor-color="black"
      >
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
          <div className="p-8">
            <div className="flex flex-col items-center mb-6">
              <FiCheckCircle className="h-16 w-16 text-green-600" />
              <h1 className="mt-4 text-2xl font-bold text-gray-900 font-[futura]">
                Order Confirmed!
              </h1>
              <p className="mt-2 text-gray-600 font-[futura]">
                Thank you for your purchase with Moonlit Threads
              </p>
            </div>

            {loading ? (
              <p className="text-center text-gray-500 py-6">Loading order summary...</p>
            ) : order ? (
              <>
                <div className="border-t border-b border-gray-200 py-6">
                  <h2 className="text-lg font-medium text-gray-900 mb-4">
                    Order Summary
                  </h2>

                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Order ID</span>
                    <span className="font-medium">
                      #{order._id?.slice(-8).toUpperCase()}
                    </span>
                  </div>

                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Date</span>
                    <span className="font-medium">
                      {new Date(order.createdAt || Date.now()).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Status</span>
                    <span className="font-medium text-green-700">{order.status}</span>
                  </div>

                  <div className="flex justify-between mb-4">
                    <span className="text-gray-600">Total</span>
                    <span className="font-bold">
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center text-green-700">
                    <FiTruck className="mr-2" />
                    <span>Your order is confirmed and being prepared for dispatch.</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">
                    Your Items
                  </h3>
                  <ul className="divide-y divide-gray-200">
                    {order.items?.map((item, idx) => (
                      <li key={`${item.productId}-${idx}`} className="py-3 flex justify-between">
                        <div>
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-gray-600">
                            Size: {item.size} · Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <p className="text-center text-gray-600 py-6">
                Your payment was received. You can view your order history from your dashboard.
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/")}
                className="flex-1 bg-[var(--color-dark-brown)] hover:bg-[var(--color-medium-brown)] text-white py-2 px-4 rounded-md flex items-center justify-center"
              >
                <FiHome className="mr-2" />
                Back to Home
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 bg-white hover:bg-gray-50 text-[var(--color-dark-brown)] py-2 px-4 border border-[var(--color-tan)] rounded-md flex items-center justify-center"
              >
                <FiShoppingBag className="mr-2" />
                View Orders
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default OrderSuccessPage;
