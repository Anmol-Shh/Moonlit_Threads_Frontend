import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import Sidebar from "./Sidebar";
import CartSidebar from "./CartSidebar";
import usericon from "../assets/userIcon.svg";
import usercart from "../assets/vuesax-linear-shop1.svg";

const NAV_LINKS = [
  { label: "Shop", to: "/shop" },
  { label: "Men", to: "/shop/men" },
  { label: "Women", to: "/shop/women" },
  { label: "Fragrance", to: "/fragrance" },
  { label: "Latest", to: "/Latest" },
];

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAuthStore();
  const { cart, fetchCart, resetCart } = useCartStore();

  useEffect(() => {
    if (isAuthenticated && user?._id) {
      fetchCart(user._id);
    } else {
      resetCart();
    }
  }, [isAuthenticated, user?._id, fetchCart, resetCart]);

  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const handleUserClick = () => {
    if (isAuthenticated && user) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
  };

  return (
    <>
      <header className="sticky top-0 z-30 shadow-sm">
        <nav className="bname py-3 px-4 md:px-10 text-black grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
          <div className="flex items-center gap-4 justify-self-start min-w-0">
            <button
              onClick={toggleSidebar}
              aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
              className="menu-btn active:scale-90 ease-in-out duration-100 shrink-0 inline-flex items-center gap-2 hover:bg-white/10 transition-colors"
            >
              {isSidebarOpen ? <X size={15} /> : <Menu size={15} />}
              <span>{isSidebarOpen ? "Close" : "Menu"}</span>
            </button>

            <div className="hidden xl:flex items-center gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = location.pathname.toLowerCase() === link.to.toLowerCase();
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-[11px] uppercase tracking-[0.16em] font-[futura] whitespace-nowrap transition-opacity ${
                      isActive
                        ? "text-white underline underline-offset-4"
                        : "text-[#e1d9d2]/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>

          <h2
            className="Moonlit-Threads cursor-pointer whitespace-nowrap justify-self-center text-center"
            onClick={() => navigate("/")}
          >
            Moonlit Threads
          </h2>

          <div className="icons flex gap-5 md:gap-7 items-center justify-self-end">
            <button
              type="button"
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label="Search products"
              className="text-[#e1d9d2] hover:text-white hover:scale-110 transition bg-transparent border-0 p-0"
            >
              {isSearchOpen ? <X size={19} /> : <Search size={19} />}
            </button>

            <img
              className="cursor-pointer hover:scale-110 transition"
              src={usericon}
              alt="User Account"
              title={isAuthenticated ? "Account Dashboard" : "Sign In"}
              onClick={handleUserClick}
            />

            <div
              className="relative cursor-pointer"
              onClick={toggleCart}
              title="Shopping Bag"
            >
              <img
                className="hover:scale-110 transition"
                src={usercart}
                alt="Cart Icon"
              />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#5A7061] text-white text-[10px] font-bold rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
          </div>
        </nav>

        {isSearchOpen && (
          <form
            onSubmit={handleSearchSubmit}
            className="bg-[#321e12] border-t border-[#8c755d]/30 px-4 md:px-10 py-3 flex items-center gap-3"
          >
            <Search size={17} className="text-[#e1d9d2]/70 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coats, blazers, fragrances..."
              className="w-full bg-transparent text-[#e1d9d2] placeholder-[#e1d9d2]/50 text-sm focus:outline-none font-[futura]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 rounded-full bg-[#e1d9d2] text-[#321e12] text-xs uppercase tracking-wider font-[futura] hover:bg-white transition-colors"
            >
              Search
            </button>
          </form>
        )}
      </header>

      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <CartSidebar isOpen={isCartOpen} toggleCart={toggleCart} />
    </>
  );
};

export default Header;
