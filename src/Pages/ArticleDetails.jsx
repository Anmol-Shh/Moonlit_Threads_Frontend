import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  Minus,
  Plus,
  Ruler,
  Share2,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";
import { useCartStore } from "../store/cartStore";
import { initiateRazorpayCheckout } from "../utils/razorpayCheckout";
import CustomLoadingScreen from "../components/LoadingScreen";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BlurText from "../components/reactbits/BlurText";
import ShinyText from "../components/reactbits/ShinyText";
import TiltedCard from "../components/reactbits/TiltedCard";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import Magnet from "../components/reactbits/Magnet";
import fallbackImg from "../assets/Moonlit_Threads.png";

const formatPrice = (price) => {
  if (typeof price !== "number") return price;
  return price.toLocaleString("en-IN");
};

const SIZE_GUIDE_ROWS = [
  { size: "XS", chest: '34–36"', shoulder: '16.5"', length: '26.5"' },
  { size: "S", chest: '36–38"', shoulder: '17.2"', length: '27.5"' },
  { size: "M", chest: '38–40"', shoulder: '18.0"', length: '28.5"' },
  { size: "L", chest: '40–42"', shoulder: '18.8"', length: '29.5"' },
  { size: "XL", chest: '42–44"', shoulder: '19.5"', length: '30.5"' },
];

const ArticleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { addToCart } = useCartStore();

  const [article, setArticle] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState("craft");
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    if (!id) {
      setError("Invalid Product ID");
      return;
    }

    setArticle(null);
    setActiveImageIndex(0);
    setSelectedSize("");
    setQuantity(1);
    setJustAdded(false);

    const savedWishlist = JSON.parse(localStorage.getItem("mt_wishlist") || "[]");
    setIsWishlisted(savedWishlist.includes(id));

    const fetchArticleAndRelated = async () => {
      try {
        const [detailRes, allRes] = await Promise.all([
          axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/products/${id}`),
          axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/products`),
        ]);

        const current = detailRes.data;
        setArticle(current);
        if (current.sizes?.length === 1) {
          setSelectedSize(current.sizes[0]);
        } else if (current.sizes?.includes("M")) {
          setSelectedSize("M");
        }

        const all = Array.isArray(allRes.data) ? allRes.data : [];
        const sameCategory = all.filter(
          (p) =>
            p._id !== current._id &&
            p.category?.toLowerCase() === current.category?.toLowerCase()
        );
        const others = all.filter(
          (p) =>
            p._id !== current._id &&
            p.category?.toLowerCase() !== current.category?.toLowerCase()
        );
        setRelatedProducts([...sameCategory, ...others].slice(0, 4));
      } catch (err) {
        console.error("Error fetching article details:", err);
        setError("Failed to load article details");
      }
    };

    fetchArticleAndRelated();
  }, [id]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsLightboxOpen(false);
        setIsSizeGuideOpen(false);
      }
    };
    if (isLightboxOpen || isSizeGuideOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, isSizeGuideOpen]);

  if (error) {
    return (
      <>
        <Header />
        <div className="p-12 text-center text-red-700 font-[futura]">{error}</div>
        <Footer />
      </>
    );
  }

  if (!article) return <CustomLoadingScreen />;

  const images =
    Array.isArray(article.images) && article.images.length > 0
      ? article.images
      : [fallbackImg];
  const sizes = Array.isArray(article.sizes) ? article.sizes : [];
  const mainImage = images[activeImageIndex] || images[0] || fallbackImg;
  const discountedPrice =
    article.discount > 0
      ? Math.round(article.price * (1 - article.discount / 100))
      : article.price;

  const handleToggleWishlist = () => {
    const saved = JSON.parse(localStorage.getItem("mt_wishlist") || "[]");
    let next;
    if (saved.includes(article._id)) {
      next = saved.filter((item) => item !== article._id);
      setIsWishlisted(false);
      toast("Removed from wishlist");
    } else {
      next = [...saved, article._id];
      setIsWishlisted(true);
      toast.success("Saved to wishlist");
    }
    localStorage.setItem("mt_wishlist", JSON.stringify(next));
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied");
    } catch {
      toast.error("Unable to copy link");
    }
  };

  const handleBuyNow = async () => {
    if (!user) {
      toast.error("Please log in to continue to checkout.");
      navigate("/login");
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size before proceeding to checkout.");
      return;
    }

    await initiateRazorpayCheckout({
      orderPayload: {
        mode: "buyNow",
        productId: article._id,
        size: selectedSize,
        quantity,
      },
      description: `${article.title} - Size: ${selectedSize} (x${quantity})`,
      user,
      onSuccess: (order) => {
        navigate("/order-success", { state: { order } });
      },
    });
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error("Please log in to add items to the cart.");
      navigate("/login");
      return;
    }

    if (!selectedSize) {
      toast.error("Please select a size before adding to cart.");
      return;
    }

    try {
      await addToCart({
        userId: user._id,
        productId: article._id,
        title: article.title,
        quantity: Number(quantity),
        size: selectedSize,
        price: article.price,
        image: images[0],
      });
      setJustAdded(true);
      toast.success("Item added to your bag!");
    } catch (err) {
      console.error("Error adding to cart:", err);
      toast.error(err.response?.data?.message || "Error adding to cart");
    }
  };

  const accordionItems = [
    {
      key: "craft",
      title: "Craftsmanship & Specifications",
      content: `Category: ${article.category || "Atelier"} · Available Sizes: ${
        sizes.length > 0 ? sizes.join(", ") : "One Size"
      }. Cut to balanced proportions with signature lining and atelier-grade hardware.`,
    },
    {
      key: "shipping",
      title: "Complimentary Express Delivery",
      content:
        "Dispatched within 24–48 hours in signature Moonlit Threads garment packaging with insured door-to-door courier tracking across India.",
    },
    {
      key: "care",
      title: "Care & Authenticity Guarantee",
      content:
        "Every piece undergoes multi-point atelier verification. Specialist dry cleaning recommended to preserve silhouette, lining, and hardware.",
    },
  ];

  return (
    <>
      <Header />

      <div className="bg-[#F3F1ED] min-h-screen pb-16">
        {/* Top Breadcrumb Bar */}
        <div className="max-w-7xl mx-auto px-5 md:px-10 pt-6 pb-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[var(--color-grayish-brown)]">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 hover:text-[var(--color-dark-brown)] transition-colors"
          >
            <ArrowLeft size={15} /> Back
          </button>
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[var(--color-dark-brown)]">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-[var(--color-dark-brown)]">
              Shop
            </Link>
            <span>/</span>
            <span className="text-[var(--color-dark-brown)] font-semibold">
              {article.category}
            </span>
          </div>
        </div>

        {/* Main 12-Column Product Showcase */}
        <div className="max-w-7xl mx-auto px-5 md:px-10 pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-4"
            >
              <TiltedCard
                rotateAmplitude={4}
                scaleOnHover={1.01}
                className="w-full rounded-2xl"
              >
                <div className="relative bg-white rounded-2xl border border-[#dfd7cc] shadow-sm overflow-hidden aspect-[4/4.6] flex items-center justify-center group">
                  {article.discount > 0 && (
                    <span className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-[#321e12] text-[#e1d9d2] text-[11px] uppercase tracking-wider">
                      Save {article.discount}%
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    aria-label="Zoom product image"
                    className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#F3F1ED]/90 text-[#321e12] hover:bg-white shadow-sm transition-all opacity-90 group-hover:opacity-100"
                  >
                    <Maximize2 size={16} />
                  </button>

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === 0 ? images.length - 1 : prev - 1
                          )
                        }
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/85 hover:bg-white text-[#321e12] shadow transition-opacity opacity-0 group-hover:opacity-100"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImageIndex((prev) =>
                            prev === images.length - 1 ? 0 : prev + 1
                          )
                        }
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/85 hover:bg-white text-[#321e12] shadow transition-opacity opacity-0 group-hover:opacity-100"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}

                  <img
                    src={mainImage}
                    alt={article.title}
                    onClick={() => setIsLightboxOpen(true)}
                    className="w-full h-full object-contain p-4 cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.03]"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg;
                    }}
                  />

                  <span className="absolute bottom-3 right-4 text-[11px] tracking-widest uppercase text-[#847a71] bg-white/90 px-2.5 py-0.5 rounded-full">
                    {activeImageIndex + 1} / {images.length}
                  </span>
                </div>
              </TiltedCard>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, index) => {
                  const active = index === activeImageIndex;
                  return (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      className={`shrink-0 w-20 h-24 rounded-xl overflow-hidden bg-white border-2 transition-all ${
                        active
                          ? "border-[#321e12] shadow-md scale-[1.02]"
                          : "border-[#dfd7cc] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${article.title} view ${index + 1}`}
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImg;
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Right Column: Sticky Purchase Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 lg:sticky lg:top-24 bg-white/75 backdrop-blur-sm rounded-2xl border border-[#dfd7cc] p-6 md:p-8 shadow-sm space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <ShinyText
                    text={`MOONLIT THREADS ATELIER · ${article.category?.toUpperCase()}`}
                    className="text-[11px] uppercase tracking-[0.22em] font-semibold mb-2"
                  />
                  <BlurText
                    text={article.title}
                    className="text-2xl md:text-3xl font-bold text-[#321e12] font-[futura] leading-snug"
                  />
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleWishlist}
                    aria-label="Save to wishlist"
                    className={`p-2.5 rounded-full border transition-colors ${
                      isWishlisted
                        ? "bg-[#321e12] text-white border-[#321e12]"
                        : "bg-white text-[#321e12] border-[#dfd7cc] hover:border-[#321e12]"
                    }`}
                  >
                    <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share product"
                    className="p-2.5 rounded-full bg-white text-[#321e12] border border-[#dfd7cc] hover:border-[#321e12] transition-colors"
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="border-y border-[#e7dfd5] py-4 flex items-baseline justify-between flex-wrap gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl md:text-3xl font-bold text-[#321e12] font-[futura]">
                    ₹{formatPrice(discountedPrice)}
                  </span>
                  {article.discount > 0 && (
                    <span className="text-base line-through text-[#847a71]">
                      ₹{formatPrice(article.price)}
                    </span>
                  )}
                </div>
                <span className="text-xs text-[#5A7061] font-medium">
                  Inclusive of all taxes
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#5c524a]">
                {article.description}
              </p>

              {/* Size Selector + Guide */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#321e12]">
                    Select Size {selectedSize ? `· ${selectedSize}` : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#5A7061] hover:text-[#321e12] underline underline-offset-4"
                  >
                    <Ruler size={13} /> Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[52px] px-4 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                          isSelected
                            ? "bg-[#321e12] text-white border-[#321e12] shadow-sm"
                            : "bg-white text-[#321e12] border-[#d6cdc2] hover:border-[#321e12]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest font-semibold text-[#321e12]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#d6cdc2] rounded-xl bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="p-2.5 text-[#321e12] disabled:opacity-40 hover:bg-[#e1d9d2]/40 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="px-5 font-semibold text-[#321e12]">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 text-[#321e12] hover:bg-[#e1d9d2]/40 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>

              {/* Primary CTAs with ReactBits Magnet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <Magnet padding={24} magnetStrength={5} className="w-full">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#5A7061] hover:bg-[#495c4f] text-white font-semibold text-sm uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Add to Bag
                  </button>
                </Magnet>
                <Magnet padding={24} magnetStrength={5} className="w-full">
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#321e12] hover:bg-[#4b2e1c] text-white font-semibold text-sm uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Buy Now
                  </button>
                </Magnet>
              </div>

              {justAdded && (
                <button
                  type="button"
                  onClick={() => navigate("/cart")}
                  className="w-full py-2.5 rounded-xl border border-[#5A7061] text-[#5A7061] hover:bg-[#5A7061] hover:text-white text-xs uppercase tracking-widest font-semibold transition-colors"
                >
                  View Shopping Bag →
                </button>
              )}

              {/* Accordion Details */}
              <div className="divide-y divide-[#e7dfd5] border-t border-[#e7dfd5] pt-2">
                {accordionItems.map((item) => {
                  const isOpen = openAccordion === item.key;
                  return (
                    <div key={item.key} className="py-3">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? null : item.key)
                        }
                        className="w-full flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-[#321e12]"
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-2.5 text-xs leading-relaxed text-[#6b5d52]">
                              {item.content}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Atelier Value Strip using SpotlightCard */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
            <SpotlightCard className="bg-white/80 rounded-2xl border border-[#dfd7cc] p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#321e12]">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#321e12]">
                    Atelier Craftsmanship
                  </h3>
                  <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                    Selected luxury outerwear and signature pieces sourced for enduring drape and detail.
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-white/80 rounded-2xl border border-[#dfd7cc] p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#5A7061]">
                  <Truck size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#321e12]">
                    Insured Express Dispatch
                  </h3>
                  <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                    Complimentary courier delivery with protective garment packaging and live tracking.
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="bg-white/80 rounded-2xl border border-[#dfd7cc] p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#321e12]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#321e12]">
                    Verified &amp; Protected
                  </h3>
                  <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                    Signature-verified Razorpay checkout with 14-day hassle-free size exchanges.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <div className="flex items-end justify-between mb-6">
                <div>
                  <ShinyText
                    text="CURATED PAIRINGS"
                    className="text-xs uppercase tracking-[0.22em] font-semibold"
                  />
                  <h2 className="text-2xl md:text-3xl text-[#321e12] font-[futura] mt-1">
                    You May Also Like
                  </h2>
                </div>
                <Link
                  to="/shop"
                  className="text-xs uppercase tracking-widest text-[#321e12] hover:text-[#5A7061] underline underline-offset-4"
                >
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((item) => (
                  <SpotlightCard
                    key={item._id}
                    onClick={() => navigate(`/products/${item._id}`)}
                    className="cursor-pointer bg-white rounded-xl border border-[#dfd7cc] overflow-hidden shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="h-72 overflow-hidden bg-[#f8f6f2]">
                      <img
                        src={item.images?.[0] || fallbackImg}
                        alt={item.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fallbackImg;
                        }}
                      />
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#847a71]">
                        {item.category}
                      </p>
                      <h3 className="text-sm font-semibold text-[#321e12] mt-1 line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5A7061] font-semibold mt-1">
                        ₹{formatPrice(item.price)}
                      </p>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close zoom preview"
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X size={22} />
            </button>
            <img
              src={mainImage}
              alt={article.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] object-contain rounded-xl bg-white p-2"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSizeGuideOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F3F1ED] rounded-2xl max-w-lg w-full p-6 border border-[#d6cdc2] shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-[#321e12] font-[futura]">
                  Atelier Size Guide
                </h3>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="p-1.5 rounded-full hover:bg-black/10 text-[#321e12]"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-xs text-[#6b5d52] mb-4">
                Measurements reflect garment dimensions for tailored and relaxed outerwear fits.
              </p>
              <div className="overflow-x-auto bg-white rounded-xl border border-[#dfd7cc]">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#321e12] text-[#e1d9d2] text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-4">Size</th>
                      <th className="py-2.5 px-4">Chest</th>
                      <th className="py-2.5 px-4">Shoulder</th>
                      <th className="py-2.5 px-4">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7dfd5] text-[#321e12]">
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td className="py-2.5 px-4 font-semibold">{row.size}</td>
                        <td className="py-2.5 px-4">{row.chest}</td>
                        <td className="py-2.5 px-4">{row.shoulder}</td>
                        <td className="py-2.5 px-4">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
};

export default ArticleDetails;
