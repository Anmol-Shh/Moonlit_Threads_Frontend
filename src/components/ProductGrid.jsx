import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import toast from "react-hot-toast";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import axios from "axios";
import CustomLoadingScreen from "./LoadingScreen";
import SpotlightCard from "./reactbits/SpotlightCard";
import fallbackImg from "../assets/Moonlit_Threads.png";

const ProductGrid = ({
  category = null,
  cardBgClass = "bg-white",
  searchQuery = "",
  sortBy = "featured",
  selectedSize = null,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [slideProgress, setSlideProgress] = useState({});
  const [wishlist, setWishlist] = useState(() =>
    JSON.parse(localStorage.getItem("mt_wishlist") || "[]")
  );
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/products`
        );
        const allProducts = Array.isArray(response.data) ? response.data : [];
        const filtered = category
          ? allProducts.filter(
              (product) =>
                product.category?.toLowerCase() === category.toLowerCase()
            )
          : allProducts;
        if (isMounted) {
          setProducts(filtered);
          setError(null);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
        if (isMounted)
          setError("Unable to load products right now. Please try again.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [category]);

  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = query
      ? products.filter(
          (p) =>
            p.title?.toLowerCase().includes(query) ||
            p.description?.toLowerCase().includes(query) ||
            p.category?.toLowerCase().includes(query)
        )
      : [...products];

    if (selectedSize) {
      list = list.filter(
        (p) => Array.isArray(p.sizes) && p.sizes.includes(selectedSize)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return list;
  }, [products, searchQuery, selectedSize, sortBy]);

  const handleArticleClick = (productId) => {
    if (!productId || productId.length !== 24) {
      console.error("Invalid Product ID:", productId);
      return;
    }
    navigate(`/products/${productId}`);
  };

  const toggleWishlist = (e, productId) => {
    e.stopPropagation();
    const saved = JSON.parse(localStorage.getItem("mt_wishlist") || "[]");
    let next;
    if (saved.includes(productId)) {
      next = saved.filter((id) => id !== productId);
      toast("Removed from wishlist");
    } else {
      next = [...saved, productId];
      toast.success("Saved to wishlist");
    }
    localStorage.setItem("mt_wishlist", JSON.stringify(next));
    setWishlist(next);
  };

  if (loading) return <CustomLoadingScreen />;

  if (error) {
    return (
      <div className="px-6 py-12 text-center text-red-700 font-[futura]">
        {error}
      </div>
    );
  }

  if (visibleProducts.length === 0) {
    return (
      <div className="px-6 py-12 text-center text-[var(--color-dark-brown)] font-[futura]">
        {searchQuery
          ? `No pieces found matching "${searchQuery}".`
          : "No products available in this collection yet."}
      </div>
    );
  }

  return (
    <div className="px-6 py-4 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-grayish-brown)]">
        <span>
          Showing {visibleProducts.length} piece
          {visibleProducts.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {visibleProducts.map((product, idx) => {
          const images =
            Array.isArray(product.images) && product.images.length > 0
              ? product.images
              : [fallbackImg];
          const sizes = Array.isArray(product.sizes) ? product.sizes : [];
          const totalSlides = images.length;
          const progress =
            slideProgress[product._id] ?? (1 / totalSlides) * 100;
          const isSaved = wishlist.includes(product._id);
          const hasDiscount = product.discount > 0;
          const salePrice = hasDiscount
            ? Math.round(product.price * (1 - product.discount / 100))
            : product.price;

          return (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.32) }}
            >
              <SpotlightCard
                className={`group cursor-pointer ${cardBgClass} rounded-2xl overflow-hidden border border-[#dfd7cc] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full`}
                onClick={() => handleArticleClick(product._id)}
              >
                {/* Studio Media Stage */}
                <div className="relative overflow-hidden bg-white swiper-container">
                  {/* Top Badges & Wishlist */}
                  <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none">
                    {hasDiscount ? (
                      <span className="bg-[#5A7061] text-white text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                        {product.discount}% Off
                      </span>
                    ) : (
                      <span />
                    )}
                    <button
                      type="button"
                      onClick={(e) => toggleWishlist(e, product._id)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.title} from wishlist`
                          : `Save ${product.title} to wishlist`
                      }
                      className={`pointer-events-auto p-2 rounded-full border backdrop-blur-sm transition-all ${
                        isSaved
                          ? "bg-[#321e12] text-white border-[#321e12]"
                          : "bg-white/90 text-[#321e12] border-[#e4ddd3] opacity-80 group-hover:opacity-100 hover:border-[#321e12]"
                      }`}
                    >
                      <Heart
                        size={14}
                        fill={isSaved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <Swiper
                    modules={[Navigation, Pagination]}
                    navigation={{
                      nextEl: `.next-button-${product._id}`,
                      prevEl: `.prev-button-${product._id}`,
                    }}
                    loop={images.length > 1}
                    slidesPerView={1}
                    spaceBetween={0}
                    preventClicks={false}
                    preventClicksPropagation={false}
                    style={{ overflow: "hidden" }}
                    className="w-full"
                    onSlideChange={(swiper) => {
                      const nextProgress =
                        ((swiper.realIndex + 1) / totalSlides) * 100;
                      setSlideProgress((prev) => ({
                        ...prev,
                        [product._id]: nextProgress,
                      }));
                    }}
                  >
                    {images.map((img, i) => (
                      <SwiperSlide key={i} className="overflow-hidden">
                        <div
                          className="relative h-80 w-full bg-white flex items-center justify-center overflow-hidden"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleArticleClick(product._id);
                          }}
                        >
                          <img
                            src={img}
                            alt={`${product.title} - Image ${i + 1}`}
                            className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = fallbackImg;
                            }}
                          />
                        </div>
                      </SwiperSlide>
                    ))}

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Next product image"
                          className={`next-button-${product._id} absolute top-1/2 right-2.5 z-10 -translate-y-1/2 bg-[#321e12]/80 hover:bg-[#321e12] text-white rounded-full p-1.5 cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ChevronRight size={16} />
                        </button>
                        <button
                          type="button"
                          aria-label="Previous product image"
                          className={`prev-button-${product._id} absolute top-1/2 left-2.5 z-10 -translate-y-1/2 bg-[#321e12]/80 hover:bg-[#321e12] text-white rounded-full p-1.5 cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ChevronLeft size={16} />
                        </button>
                      </>
                    )}
                  </Swiper>

                  {/* Hover Size Preview Bar */}
                  {sizes.length > 0 && (
                    <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-250">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#321e12]/90 backdrop-blur-sm text-[#e1d9d2] shadow-md">
                        {sizes.map((sz) => (
                          <span
                            key={sz}
                            className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white/10"
                          >
                            {sz}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Minimal Progress Track */}
                  <div
                    className="relative h-[2px] bg-[#ebe4da] z-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div
                      className="absolute top-0 left-0 h-full bg-[#5A7061] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Editorial Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between bg-[#FAF8F5] border-t border-[#ebe4da]">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#847a71] mb-1">
                      <span>{product.category}</span>
                      {sizes.length > 0 && (
                        <span>{sizes.length} sizes</span>
                      )}
                    </div>
                    <h4 className="prodName text-[15px] font-semibold text-[#321e12] leading-snug line-clamp-1 group-hover:text-[#5A7061] transition-colors">
                      {product.title}
                    </h4>
                  </div>

                  {typeof product.price === "number" && (
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#ece5dc]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-[#321e12] font-[futura]">
                          ₹{salePrice.toLocaleString("en-IN")}
                        </span>
                        {hasDiscount && (
                          <span className="text-xs line-through text-[#847a71]">
                            ₹{product.price.toLocaleString("en-IN")}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[#5A7061] opacity-80 group-hover:opacity-100">
                        <ShoppingBag size={12} />
                        View
                      </span>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductGrid;
