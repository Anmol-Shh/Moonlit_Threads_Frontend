import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  LogOut,
  Mail,
  Package,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import toast from "react-hot-toast";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BlurText from "../components/reactbits/BlurText";
import ShinyText from "../components/reactbits/ShinyText";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import Magnet from "../components/reactbits/Magnet";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { formatDate } from "../utils/date";
import fallbackImg from "../assets/Moonlit_Threads.png";

const DashboardPage = () => {
  const { user, logout } = useAuthStore();
  const { cart, resetCart } = useCartStore();
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState(() =>
    JSON.parse(localStorage.getItem("mt_wishlist") || "[]")
  );

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/orders`
        );
        setOrders(Array.isArray(res.data?.orders) ? res.data.orders : []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoadingOrders(false);
      }
    };

    if (user?._id) {
      fetchOrders();
    } else {
      setLoadingOrders(false);
    }
  }, [user?._id]);

  useEffect(() => {
    const fetchWishlistItems = async () => {
      if (wishlistIds.length === 0) {
        setWishlistProducts([]);
        return;
      }
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/products`
        );
        const all = Array.isArray(res.data) ? res.data : [];
        setWishlistProducts(all.filter((p) => wishlistIds.includes(p._id)));
      } catch (err) {
        console.error("Error fetching wishlist products:", err);
      }
    };

    fetchWishlistItems();
  }, [wishlistIds]);

  const handleRemoveWishlist = (e, productId) => {
    e.stopPropagation();
    const next = wishlistIds.filter((id) => id !== productId);
    localStorage.setItem("mt_wishlist", JSON.stringify(next));
    setWishlistIds(next);
    toast("Removed from wishlist");
  };

  const handleLogout = async () => {
    try {
      await logout();
      resetCart();
      toast.success("Signed out");
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (!user) return null;

  const initials = (user.name || "M")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  const totalBagItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const bagSubtotal = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );
  const totalSpent = orders.reduce(
    (sum, order) => sum + Number(order.totalAmount || 0),
    0
  );

  return (
    <>
      <Header />

      <div className="bg-[#F3F1ED] min-h-screen pb-14">
        {/* Top Member Banner */}
        <div className="bg-[#321e12] text-[#e1d9d2] border-b border-[#8c755d]/30">
          <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <ShinyText
                text="MOONLIT THREADS ATELIER · MEMBER"
                variant="light"
                className="text-[11px] uppercase tracking-[0.25em] font-semibold mb-2"
              />
              <BlurText
                text={`Welcome back, ${user.name}`}
                className="mensHeader text-3xl sm:text-4xl md:text-5xl text-white"
              />
              <div className="flex flex-wrap items-center gap-3 mt-2.5 text-xs text-[#e1d9d2]/80">
                <span>{user.email}</span>
                {user.isVerified && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#5A7061] text-white text-[11px] font-medium">
                    <CheckCircle2 size={12} /> Verified Account
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={20} magnetStrength={5}>
                <button
                  type="button"
                  onClick={() => navigate("/shop")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e1d9d2] text-[#321e12] text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors"
                >
                  Shop Collection <ArrowRight size={14} />
                </button>
              </Magnet>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#e1d9d2]/45 text-[#e1d9d2] text-xs uppercase tracking-widest font-semibold hover:bg-white/10 transition-colors"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-5 md:px-10 -mt-5 space-y-8">
          {/* KPI Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <SpotlightCard className="bg-white rounded-2xl border border-[#dfd7cc] p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#847a71] font-semibold">
                    Orders Placed
                  </p>
                  <p className="text-2xl font-bold text-[#321e12] mt-1 font-[futura]">
                    {orders.length}
                  </p>
                  <p className="text-xs text-[#6b5d52] mt-0.5">
                    Total spent: ₹{totalSpent.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#321e12]">
                  <Package size={22} />
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard
              onClick={() => navigate("/cart")}
              className="cursor-pointer bg-white rounded-2xl border border-[#dfd7cc] p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#847a71] font-semibold">
                    Shopping Bag
                  </p>
                  <p className="text-2xl font-bold text-[#321e12] mt-1 font-[futura]">
                    {totalBagItems} item{totalBagItems === 1 ? "" : "s"}
                  </p>
                  <p className="text-xs text-[#5A7061] font-medium mt-0.5">
                    {totalBagItems > 0
                      ? `Subtotal: ₹${bagSubtotal.toLocaleString("en-IN")} →`
                      : "Explore pieces →"}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#5A7061]">
                  <ShoppingBag size={22} />
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-white rounded-2xl border border-[#dfd7cc] p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#847a71] font-semibold">
                    Saved Wishlist
                  </p>
                  <p className="text-2xl font-bold text-[#321e12] mt-1 font-[futura]">
                    {wishlistProducts.length}
                  </p>
                  <p className="text-xs text-[#6b5d52] mt-0.5">
                    Curated favorites
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#321e12]">
                  <Heart size={22} />
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* 12-Column Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Profile & Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-4 space-y-6"
            >
              <div className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm">
                <div className="flex items-center gap-4 pb-5 border-b border-[#ebe4da]">
                  <div className="w-16 h-16 rounded-full bg-[#321e12] text-[#e1d9d2] flex items-center justify-center text-xl font-bold tracking-wider shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-[#321e12] font-[futura] truncate">
                      {user.name}
                    </h2>
                    <p className="text-xs text-[#847a71] truncate">{user.email}</p>
                  </div>
                </div>

                <div className="space-y-4 pt-5 text-sm">
                  <div className="flex items-center gap-3">
                    <Calendar size={16} className="text-[#5A7061] shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#847a71]">
                        Member Since
                      </p>
                      <p className="text-sm font-medium text-[#321e12]">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "N/A"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock size={16} className="text-[#5A7061] shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#847a71]">
                        Last Login
                      </p>
                      <p className="text-sm font-medium text-[#321e12]">
                        {user.lastLogin ? formatDate(user.lastLogin) : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#847a71] font-semibold mb-3">
                  Quick Navigation
                </p>
                {[
                  { label: "Shop All Pieces", to: "/shop", icon: ShoppingBag },
                  { label: "Latest S'25 Drops", to: "/Latest", icon: Sparkles },
                  { label: "My Shopping Bag", to: "/cart", icon: Package },
                  { label: "Contact Concierge", to: "/ContactUs", icon: Mail },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F3F1ED]/70 hover:bg-[#321e12] text-[#321e12] hover:text-[#e1d9d2] text-sm font-[futura] transition-colors group"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={15} className="text-[#5A7061] group-hover:text-[#e1d9d2]" />
                        {link.label}
                      </span>
                      <ArrowRight size={14} className="opacity-50 group-hover:opacity-100" />
                    </Link>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Column: Orders + Saved Wishlist */}
            <div className="lg:col-span-8 space-y-6">
              {/* Orders */}
              <div className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#ebe4da]">
                  <div>
                    <h2 className="text-xl font-bold text-[#321e12] font-[futura]">
                      Order History
                    </h2>
                    <p className="text-xs text-[#847a71]">
                      Track verified purchases and inspect receipts
                    </p>
                  </div>
                  <Link
                    to="/shop"
                    className="text-xs uppercase tracking-widest font-semibold text-[#5A7061] hover:text-[#321e12]"
                  >
                    Browse Store →
                  </Link>
                </div>

                {loadingOrders ? (
                  <p className="text-sm text-[#847a71] py-6 text-center">
                    Loading your orders...
                  </p>
                ) : orders.length === 0 ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#F3F1ED] text-[#321e12] flex items-center justify-center mx-auto">
                      <Package size={20} />
                    </div>
                    <p className="text-sm font-medium text-[#321e12]">
                      No orders placed yet
                    </p>
                    <p className="text-xs text-[#6b5d52] max-w-sm mx-auto">
                      Once you complete a purchase, your order details and delivery status will appear here.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/shop")}
                      className="mt-2 px-5 py-2 rounded-full bg-[#321e12] text-[#e1d9d2] text-xs uppercase tracking-widest font-semibold hover:bg-[#4b2e1c] transition-colors"
                    >
                      Start Exploring
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {orders.map((order) => {
                      const firstImg = order.items?.[0]?.image || fallbackImg;
                      return (
                        <div
                          key={order._id}
                          onClick={() =>
                            navigate("/order-success", { state: { order } })
                          }
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF8F5] hover:bg-[#F3F1ED] border border-[#e4ddd3] cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3.5">
                            <img
                              src={firstImg}
                              alt="Order item"
                              className="w-14 h-16 object-cover object-top rounded-lg bg-white border border-[#dfd7cc] shrink-0"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = fallbackImg;
                              }}
                            />
                            <div>
                              <p className="font-semibold text-sm text-[#321e12]">
                                Order #{order._id?.slice(-8).toUpperCase()}
                              </p>
                              <p className="text-xs text-[#6b5d52] mt-0.5">
                                {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                                {order.items?.length || 0} item
                                {order.items?.length === 1 ? "" : "s"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between sm:justify-end gap-4">
                            <span
                              className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                                order.status === "Delivered" || order.status === "Paid"
                                  ? "bg-[#5A7061] text-white"
                                  : order.status === "Shipped"
                                    ? "bg-[#321e12] text-[#e1d9d2]"
                                    : "bg-[#e6dfd6] text-[#321e12]"
                              }`}
                            >
                              {order.status}
                            </span>
                            <p className="font-bold text-sm text-[#321e12]">
                              ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Saved Wishlist */}
              <div className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#ebe4da]">
                  <div>
                    <h2 className="text-xl font-bold text-[#321e12] font-[futura]">
                      Saved Wishlist
                    </h2>
                    <p className="text-xs text-[#847a71]">
                      Pieces you&apos;ve saved while browsing
                    </p>
                  </div>
                </div>

                {wishlistProducts.length === 0 ? (
                  <p className="text-xs text-[#6b5d52] py-4 text-center">
                    Tap the heart icon on any piece in the shop to save it here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistProducts.map((item) => (
                      <div
                        key={item._id}
                        onClick={() => navigate(`/products/${item._id}`)}
                        className="flex items-center gap-3.5 p-3 rounded-xl bg-[#FAF8F5] hover:bg-[#F3F1ED] border border-[#e4ddd3] cursor-pointer transition-colors group"
                      >
                        <img
                          src={item.images?.[0] || fallbackImg}
                          alt={item.title}
                          className="w-16 h-20 object-contain rounded-lg bg-white p-1 border border-[#dfd7cc] shrink-0"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = fallbackImg;
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-widest text-[#847a71]">
                            {item.category}
                          </p>
                          <p className="text-sm font-semibold text-[#321e12] truncate group-hover:text-[#5A7061]">
                            {item.title}
                          </p>
                          <p className="text-xs font-bold text-[#321e12] mt-1">
                            ₹{Number(item.price || 0).toLocaleString("en-IN")}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => handleRemoveWishlist(e, item._id)}
                          aria-label={`Remove ${item.title} from wishlist`}
                          className="p-1.5 rounded-full text-[#847a71] hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default DashboardPage;
