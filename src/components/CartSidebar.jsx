import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Gift,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { initiateRazorpayCheckout } from "../utils/razorpayCheckout";
import ShinyText from "./reactbits/ShinyText";
import Magnet from "./reactbits/Magnet";
import fallbackImg from "../assets/Moonlit_Threads.png";
import "../CartSidebar.css";

const CartSidebar = ({ isOpen, toggleCart }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    cart: cartItems,
    fetchCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    resetCart,
  } = useCartStore();

  const [showGiftNote, setShowGiftNote] = useState(false);
  const [giftNote, setGiftNote] = useState(
    () => localStorage.getItem("mt_gift_note") || ""
  );

  useEffect(() => {
    if (isOpen && user?._id) {
      fetchCart(user._id);
    }
  }, [isOpen, user?._id, fetchCart]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        toggleCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggleCart]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleGiftNoteChange = (val) => {
    setGiftNote(val);
    localStorage.setItem("mt_gift_note", val);
  };

  const handleUpdateQty = async (item, nextQty) => {
    if (!user?._id || nextQty < 1) return;
    try {
      await updateQuantity(user._id, item.productId, item.size, nextQty);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update quantity.");
    }
  };

  const handleRemove = async (item) => {
    if (!user?._id) return;
    try {
      await removeFromCart(user._id, item.productId, item.size);
      toast.success("Item removed from bag");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to remove item.");
    }
  };

  const handleClearBag = async () => {
    if (!user?._id || cartItems.length === 0) return;
    try {
      await clearCart(user._id);
      toast("Shopping bag cleared");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to clear bag.");
    }
  };

  const totalCount = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleCheckout = async () => {
    if (!user) {
      toast.error("Please log in to complete your purchase.");
      toggleCart();
      navigate("/login");
      return;
    }

    await initiateRazorpayCheckout({
      orderPayload: { mode: "cart" },
      description: `Moonlit Threads Bag (${totalCount} item${totalCount === 1 ? "" : "s"})`,
      user,
      onSuccess: (order) => {
        resetCart();
        toggleCart();
        navigate("/order-success", { state: { order } });
      },
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px] z-40"
            onClick={toggleCart}
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed right-0 top-0 h-full w-full sm:w-[430px] bg-[#F3F1ED] z-50 shadow-2xl flex flex-col border-l border-[#d6cdc2]"
          >
            {/* Top Atelier Header */}
            <div className="px-6 py-5 bg-[#321e12] text-[#e1d9d2] flex items-center justify-between">
              <div>
                <ShinyText
                  text="MOONLIT THREADS"
                  variant="light"
                  className="text-[10px] uppercase tracking-[0.25em] font-semibold"
                />
                <div className="flex items-center gap-2.5 mt-0.5">
                  <ShoppingBag size={18} />
                  <h2 className="cartHeader text-lg font-semibold tracking-wide">
                    Shopping Bag
                  </h2>
                  <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-[#5A7061] text-white">
                    {totalCount}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cartItems.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearBag}
                    className="text-[11px] uppercase tracking-wider text-[#e1d9d2]/70 hover:text-white px-2 py-1 rounded transition-colors"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={toggleCart}
                  aria-label="Close shopping bag"
                  className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Complimentary Express Delivery Bar */}
            {cartItems.length > 0 && (
              <div className="px-6 py-3 bg-[#e6dfd6] border-b border-[#d6cdc2]">
                <div className="flex items-center justify-between text-xs text-[#321e12] mb-1.5">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Truck size={14} className="text-[#5A7061]" />
                    Complimentary Insured Express Delivery Unlocked
                  </span>
                  <span className="text-[11px] text-[#5A7061] font-semibold">
                    24–48h Dispatch
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/80 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-[#5A7061] rounded-full"
                  />
                </div>
              </div>
            )}

            {/* Scrollable Items */}
            <div className="cart-items flex-1 overflow-y-auto px-6 py-5 space-y-4 !max-h-none">
              {!user ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#e6dfd6] flex items-center justify-center text-[#321e12]">
                    <ShoppingBag size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#321e12]">
                      Sign in to access your bag
                    </h3>
                    <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                      Save tailored pieces across devices and check out securely with Razorpay.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      toggleCart();
                      navigate("/login");
                    }}
                    className="px-6 py-2.5 bg-[#321e12] text-[#e1d9d2] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#4b2e1c] transition-colors"
                  >
                    Sign In
                  </button>
                </div>
              ) : cartItems.length > 0 ? (
                <AnimatePresence initial={false}>
                  {cartItems.map((item) => (
                    <motion.div
                      key={`${item.productId}-${item.size}`}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 40 }}
                      transition={{ duration: 0.2 }}
                      className="flex gap-4 bg-white rounded-2xl p-3.5 border border-[#dfd7cc] shadow-sm hover:shadow-md transition-shadow"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          toggleCart();
                          navigate(`/products/${item.productId}`);
                        }}
                        className="w-20 h-28 rounded-xl overflow-hidden bg-[#f8f6f2] border border-[#ebe4da] shrink-0"
                      >
                        <img
                          src={item.image || fallbackImg}
                          alt={item.title || "Product"}
                          className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = fallbackImg;
                          }}
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                toggleCart();
                                navigate(`/products/${item.productId}`);
                              }}
                              className="text-left"
                            >
                              <h3 className="cartDetails font-semibold text-sm text-[#321e12] leading-snug hover:underline line-clamp-2">
                                {item.title || "Untitled Product"}
                              </h3>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemove(item)}
                              className="text-[#847a71] hover:text-red-600 p-1 rounded-full hover:bg-red-50 transition-colors shrink-0"
                              aria-label={`Remove ${item.title}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className="px-2 py-0.5 rounded-md bg-[#F3F1ED] border border-[#dfd7cc] text-[11px] font-medium text-[#321e12]">
                              Size: {item.size || "N/A"}
                            </span>
                            <span className="text-[11px] text-[#847a71]">
                              ₹{Number(item.price).toLocaleString("en-IN")} each
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#f0eae2]">
                          <div className="inline-flex items-center border border-[#d6cdc2] rounded-lg bg-[#F3F1ED]/70">
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item, item.quantity - 1)}
                              className="p-1.5 text-[#321e12] hover:bg-white rounded-l-lg transition-colors disabled:opacity-35"
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="px-3 text-xs font-semibold text-[#321e12]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQty(item, item.quantity + 1)}
                              className="p-1.5 text-[#321e12] hover:bg-white rounded-r-lg transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <p className="cartDetails text-sm font-bold text-[#321e12]">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center px-4 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#e6dfd6] flex items-center justify-center text-[#321e12]">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#321e12]">
                      Your shopping bag is empty
                    </h3>
                    <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                      Explore curated outerwear, heritage trenches, and signature fragrances.
                    </p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                    <button
                      onClick={() => {
                        toggleCart();
                        navigate("/shop");
                      }}
                      className="px-5 py-2.5 bg-[#321e12] text-[#e1d9d2] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#4b2e1c] transition-colors"
                    >
                      Explore Collection
                    </button>
                    <button
                      onClick={() => {
                        toggleCart();
                        navigate("/Latest");
                      }}
                      className="px-5 py-2.5 border border-[#321e12] text-[#321e12] rounded-full text-xs uppercase tracking-widest font-semibold hover:bg-[#321e12] hover:text-white transition-colors"
                    >
                      Latest Drops
                    </button>
                  </div>
                </div>
              )}

              {/* Complimentary Packaging & Gift Note */}
              {cartItems.length > 0 && (
                <div className="bg-white/80 rounded-2xl border border-[#dfd7cc] p-3.5 space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowGiftNote((prev) => !prev)}
                    className="w-full flex items-center justify-between text-xs font-medium text-[#321e12]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Gift size={15} className="text-[#5A7061]" />
                      {giftNote ? "Atelier Gift Note Added" : "Add Complimentary Gift Note"}
                    </span>
                    <span className="text-[11px] text-[#5A7061] underline underline-offset-2">
                      {showGiftNote ? "Done" : giftNote ? "Edit" : "Add"}
                    </span>
                  </button>
                  {showGiftNote && (
                    <textarea
                      rows={2}
                      value={giftNote}
                      onChange={(e) => handleGiftNoteChange(e.target.value)}
                      placeholder="Write a personal message for the atelier card..."
                      className="w-full p-2.5 rounded-xl bg-[#F3F1ED] border border-[#d6cdc2] text-xs text-[#321e12] placeholder-[#847a71] focus:outline-none focus:border-[#321e12] resize-none"
                    />
                  )}
                </div>
              )}
            </div>

            {/* Docked Summary Footer */}
            {cartItems.length > 0 && (
              <div className="border-t border-[#d6cdc2] bg-white px-6 py-5 space-y-3.5 shadow-[0_-8px_24px_rgba(50,30,18,0.06)]">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#6b5d52]">
                    <span>Atelier Garment Packaging</span>
                    <span className="text-[#321e12] font-medium">Included</span>
                  </div>
                  <div className="flex justify-between text-[#6b5d52]">
                    <span>Insured Express Delivery</span>
                    <span className="text-[#5A7061] font-semibold">Complimentary</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline pt-2 border-t border-[#ebe4da]">
                  <div>
                    <span className="subtotal text-sm uppercase tracking-wider text-[#321e12] !mb-0">
                      Total
                    </span>
                    <p className="text-[10px] text-[#847a71]">Inclusive of all taxes</p>
                  </div>
                  <span className="subtotal text-xl font-bold text-[#321e12] !mb-0">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <Magnet padding={20} magnetStrength={5} className="w-full">
                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#321e12] hover:bg-[#4b2e1c] text-[#e1d9d2] text-xs uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout · ₹{subtotal.toLocaleString("en-IN")}
                    <ArrowRight size={15} />
                  </button>
                </Magnet>

                <div className="flex items-center justify-between pt-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[#847a71]">
                    <Lock size={12} className="text-[#5A7061]" />
                    Razorpay Verified
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      toggleCart();
                      navigate("/cart");
                    }}
                    className="text-[11px] uppercase tracking-widest text-[#321e12] hover:text-[#5A7061] font-semibold underline underline-offset-4"
                  >
                    View Full Bag →
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
