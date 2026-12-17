import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Gift,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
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
import { initiateRazorpayCheckout } from "../utils/razorpayCheckout";
import fallbackImg from "../assets/Moonlit_Threads.png";

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    cart: cartItems,
    isLoading,
    fetchCart,
    updateQuantity,
    removeFromCart,
    resetCart,
  } = useCartStore();
  const [giftNote, setGiftNote] = useState(
    () => localStorage.getItem("mt_gift_note") || ""
  );

  useEffect(() => {
    if (user?._id) {
      fetchCart(user._id);
    }
  }, [user?._id, fetchCart]);

  const totalCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleGiftNoteChange = (val) => {
    setGiftNote(val);
    localStorage.setItem("mt_gift_note", val);
  };

  const handleCheckout = async () => {
    if (!user) {
      toast.error("Please log in to checkout.");
      navigate("/login");
      return;
    }

    await initiateRazorpayCheckout({
      orderPayload: { mode: "cart" },
      description: `Moonlit Threads Bag (${totalCount} item${totalCount === 1 ? "" : "s"})`,
      user,
      onSuccess: (order) => {
        resetCart();
        navigate("/order-success", { state: { order } });
      },
    });
  };

  return (
    <>
      <Header />
      <div className="bg-[#F3F1ED] min-h-[75vh] py-10 px-4 md:px-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <ShinyText
                text="MOONLIT THREADS ATELIER"
                className="text-xs uppercase tracking-[0.22em] font-semibold"
              />
              <BlurText
                text={`Shopping Bag (${totalCount})`}
                className="text-3xl md:text-4xl font-[futura] text-[#321e12] mt-1"
              />
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#321e12] hover:text-[#5A7061]"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
          </div>

          {isLoading ? (
            <p className="text-[#6b5d52] py-12 text-center">Loading your bag...</p>
          ) : cartItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-[#dfd7cc] shadow-sm space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#F3F1ED] flex items-center justify-center text-[#321e12]">
                <ShoppingBag size={26} />
              </div>
              <h2 className="text-xl font-semibold text-[#321e12]">
                Your shopping bag is currently empty
              </h2>
              <p className="text-sm text-[#6b5d52] max-w-md mx-auto">
                Discover tailored coats, heritage trenches, and signature scents in our collection.
              </p>
              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3 bg-[#321e12] text-[#e1d9d2] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#4b2e1c] transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-4">
                <div className="bg-[#e6dfd6] rounded-2xl px-5 py-3.5 border border-[#d6cdc2] flex items-center justify-between text-xs text-[#321e12]">
                  <span className="inline-flex items-center gap-2 font-medium">
                    <Truck size={15} className="text-[#5A7061]" />
                    Complimentary Insured Express Delivery Unlocked
                  </span>
                  <span className="text-[#5A7061] font-semibold">24–48h Dispatch</span>
                </div>

                {cartItems.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white p-4 rounded-2xl border border-[#dfd7cc] shadow-sm"
                  >
                    <Link
                      to={`/products/${item.productId}`}
                      className="w-24 h-28 rounded-xl overflow-hidden bg-[#f8f6f2] border border-[#ebe4da] shrink-0"
                    >
                      <img
                        src={item.image || fallbackImg}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImg;
                        }}
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/products/${item.productId}`}
                        className="font-semibold text-base text-[#321e12] hover:underline"
                      >
                        {item.title}
                      </Link>
                      <div className="flex items-center gap-2.5 mt-1.5">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F3F1ED] border border-[#dfd7cc] text-xs font-medium text-[#321e12]">
                          Size: {item.size}
                        </span>
                        <span className="text-xs text-[#847a71]">
                          ₹{Number(item.price).toLocaleString("en-IN")} each
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5">
                      <div className="inline-flex items-center border border-[#d6cdc2] rounded-xl bg-[#F3F1ED]/70">
                        <button
                          onClick={() =>
                            updateQuantity(
                              user._id,
                              item.productId,
                              item.size,
                              item.quantity - 1
                            )
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 text-[#321e12] disabled:opacity-40 hover:bg-white rounded-l-xl"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="px-3.5 text-sm font-semibold text-[#321e12]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              user._id,
                              item.productId,
                              item.size,
                              item.quantity + 1
                            )
                          }
                          className="p-2 text-[#321e12] hover:bg-white rounded-r-xl"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <p className="font-bold text-base text-[#321e12] min-w-[90px] text-right">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>

                      <button
                        onClick={() =>
                          removeFromCart(user._id, item.productId, item.size)
                        }
                        className="text-[#847a71] hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="bg-white rounded-2xl p-5 border border-[#dfd7cc] space-y-2">
                  <label className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#321e12]">
                    <Gift size={15} className="text-[#5A7061]" />
                    Complimentary Atelier Gift Note
                  </label>
                  <textarea
                    rows={2}
                    value={giftNote}
                    onChange={(e) => handleGiftNoteChange(e.target.value)}
                    placeholder="Add a personal message for the gift card (optional)..."
                    className="w-full p-3 rounded-xl bg-[#F3F1ED] border border-[#d6cdc2] text-sm text-[#321e12] placeholder-[#847a71] focus:outline-none focus:border-[#321e12] resize-none"
                  />
                </div>
              </div>

              <SpotlightCard className="lg:col-span-4 lg:sticky lg:top-24 bg-white p-6 rounded-2xl border border-[#dfd7cc] shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-[#321e12] font-[futura]">
                  Order Summary
                </h2>
                <div className="space-y-2 text-xs border-b border-[#ebe4da] pb-4">
                  <div className="flex justify-between text-[#6b5d52]">
                    <span>Items ({totalCount})</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between text-[#6b5d52]">
                    <span>Atelier Packaging</span>
                    <span className="text-[#321e12] font-medium">Included</span>
                  </div>
                  <div className="flex justify-between text-[#6b5d52]">
                    <span>Express Delivery</span>
                    <span className="text-[#5A7061] font-semibold">Complimentary</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="text-sm uppercase tracking-wider font-semibold text-[#321e12]">
                      Total
                    </span>
                    <p className="text-[11px] text-[#847a71]">Inclusive of all taxes</p>
                  </div>
                  <span className="text-2xl font-bold text-[#321e12]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <Magnet padding={20} magnetStrength={5} className="w-full">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3.5 px-5 bg-[#321e12] text-[#e1d9d2] rounded-xl text-xs uppercase tracking-widest font-semibold hover:bg-[#4b2e1c] transition-colors flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <ArrowRight size={15} />
                  </button>
                </Magnet>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#847a71]">
                  <Lock size={12} className="text-[#5A7061]" />
                  Encrypted &amp; signature-verified Razorpay checkout
                </p>
              </SpotlightCard>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
