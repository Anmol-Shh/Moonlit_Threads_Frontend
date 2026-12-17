import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Flame,
  Home,
  Mail,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import ShinyText from "./reactbits/ShinyText";

const COLLECTION_LINKS = [
  { label: "Home", to: "/", icon: Home },
  { label: "Shop All", to: "/shop", icon: Compass },
  { label: "Latest Drops", to: "/Latest", icon: Flame, badge: "S'25" },
  { label: "Men's Collection", to: "/shop/men", icon: Sparkles },
  { label: "Women's Collection", to: "/shop/women", icon: Sparkles },
  { label: "Signature Fragrances", to: "/fragrance", icon: Sparkles },
];

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { cart } = useCartStore();

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggleSidebar]);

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

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px] z-[999]"
            onClick={toggleSidebar}
          />

          {/* Slide-Over Atelier Menu */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 30 }}
            className="fixed top-0 left-0 h-full w-80 sm:w-[360px] bg-[#F3F1ED] z-[1000] shadow-2xl border-r border-[#d6cdc2] flex flex-col"
          >
            {/* Top Dark Header */}
            <div className="px-6 py-5 bg-[#321e12] text-[#e1d9d2] flex items-center justify-between">
              <div>
                <ShinyText
                  text="MOONLIT THREADS"
                  variant="light"
                  className="text-[10px] uppercase tracking-[0.25em] font-semibold"
                />
                <h2 className="text-lg font-semibold tracking-wide mt-0.5 font-[futura]">
                  Atelier Navigation
                </h2>
              </div>
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label="Close navigation menu"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Nav Sections */}
            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-7">
              <div>
                <p className="px-3 text-[10px] uppercase tracking-[0.24em] text-[#847a71] font-semibold mb-2.5">
                  Collections
                </p>
                <ul className="space-y-1">
                  {COLLECTION_LINKS.map((item, idx) => {
                    const Icon = item.icon;
                    const isActive =
                      location.pathname.toLowerCase() === item.to.toLowerCase();

                    return (
                      <motion.li
                        key={item.to}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * idx, duration: 0.25 }}
                      >
                        <Link
                          to={item.to}
                          onClick={toggleSidebar}
                          className={`group flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-[futura] transition-all ${
                            isActive
                              ? "bg-[#321e12] text-[#e1d9d2] shadow-sm"
                              : "text-[#321e12] hover:bg-white hover:shadow-sm"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <Icon
                              size={16}
                              className={
                                isActive
                                  ? "text-[#e1d9d2]"
                                  : "text-[#5A7061] group-hover:text-[#321e12]"
                              }
                            />
                            <span>{item.label}</span>
                          </span>
                          <span className="flex items-center gap-2">
                            {item.badge && (
                              <span
                                className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                                  isActive
                                    ? "bg-[#5A7061] text-white"
                                    : "bg-[#e6dfd6] text-[#321e12]"
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                            <ArrowRight
                              size={14}
                              className={`transition-transform duration-200 group-hover:translate-x-0.5 ${
                                isActive ? "opacity-100" : "opacity-40 group-hover:opacity-100"
                              }`}
                            />
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-[#dfd7cc] pt-5">
                <p className="px-3 text-[10px] uppercase tracking-[0.24em] text-[#847a71] font-semibold mb-2.5">
                  Client Services
                </p>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/cart"
                      onClick={toggleSidebar}
                      className={`group flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-[futura] transition-all ${
                        location.pathname === "/cart"
                          ? "bg-[#321e12] text-[#e1d9d2]"
                          : "text-[#321e12] hover:bg-white hover:shadow-sm"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <ShoppingBag size={16} className="text-[#5A7061]" />
                        <span>Shopping Bag</span>
                      </span>
                      {totalItems > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#5A7061] text-white">
                          {totalItems}
                        </span>
                      )}
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/ContactUs"
                      onClick={toggleSidebar}
                      className={`group flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-[futura] transition-all ${
                        location.pathname.toLowerCase() === "/contactus"
                          ? "bg-[#321e12] text-[#e1d9d2]"
                          : "text-[#321e12] hover:bg-white hover:shadow-sm"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Mail size={16} className="text-[#5A7061]" />
                        <span>Contact Concierge</span>
                      </span>
                      <ArrowRight
                        size={14}
                        className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Account Footer Card */}
            <div className="border-t border-[#d6cdc2] bg-white px-5 py-4">
              {isAuthenticated && user ? (
                <button
                  type="button"
                  onClick={() => {
                    toggleSidebar();
                    navigate("/dashboard");
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#F3F1ED] hover:bg-[#e6dfd6] transition-colors text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#321e12] text-[#e1d9d2] flex items-center justify-center shrink-0">
                      <User size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#321e12] truncate">
                        {user.name}
                      </p>
                      <p className="text-[11px] text-[#847a71] truncate">
                        View Account &amp; Orders
                      </p>
                    </div>
                  </div>
                  <ArrowRight size={15} className="text-[#321e12] shrink-0" />
                </button>
              ) : (
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSidebar();
                      navigate("/login");
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-[#321e12] hover:bg-[#4b2e1c] text-[#e1d9d2] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleSidebar();
                      navigate("/signup");
                    }}
                    className="flex-1 py-2.5 rounded-xl border border-[#321e12] text-[#321e12] hover:bg-[#F3F1ED] text-xs uppercase tracking-widest font-semibold transition-colors"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
