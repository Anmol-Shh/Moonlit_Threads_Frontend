import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Search, Sparkles, X } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import ProductGrid from "./ProductGrid";
import BlurText from "./reactbits/BlurText";
import ShinyText from "./reactbits/ShinyText";
import SpotlightCard from "./reactbits/SpotlightCard";
import Magnet from "./reactbits/Magnet";

const SIZES = ["All", "XS", "S", "M", "L", "XL"];

const CollectionPage = ({
  category,
  eyebrow,
  title,
  subtitle,
  mediaType = "video",
  mediaSrc,
  fallbackMedia,
  highlights = [],
  otherCollections = [],
  showSizes = true,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedSize, setSelectedSize] = useState("All");
  const [mediaFailed, setMediaFailed] = useState(false);
  const navigate = useNavigate();

  const scrollToCatalog = () => {
    document
      .getElementById("collection-catalog")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <Header />

      {/* Full-Bleed Editorial Hero */}
      <section className="relative w-full h-[58vh] md:h-[74vh] overflow-hidden bg-[#1c1c1c] !mt-0">
        {mediaType === "video" && !mediaFailed ? (
          <video
            className="w-full h-full object-cover object-top"
            autoPlay
            loop
            muted
            playsInline
            poster={fallbackMedia}
            onError={() => setMediaFailed(true)}
          >
            <source
              src={mediaSrc}
              type={mediaSrc?.endsWith(".webm") ? "video/webm" : "video/mp4"}
            />
          </video>
        ) : (
          <img
            src={mediaFailed && fallbackMedia ? fallbackMedia : mediaSrc}
            alt={title}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              if (fallbackMedia && e.currentTarget.src !== fallbackMedia) {
                e.currentTarget.onerror = null;
                e.currentTarget.src = fallbackMedia;
              }
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/25" />

        <div className="absolute inset-0 max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end pb-10 md:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <ShinyText
              text={eyebrow}
              variant="light"
              className="text-xs uppercase tracking-[0.26em] font-semibold mb-2"
            />
            <BlurText
              text={title}
              className="mensHeader text-4xl sm:text-5xl md:text-7xl text-white leading-tight mb-3"
            />
            <p className="text-sm md:text-base text-[#e1d9d2]/90 max-w-xl leading-relaxed mb-6">
              {subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Magnet padding={24} magnetStrength={5}>
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e1d9d2] text-[#321e12] text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors"
                >
                  Explore Pieces <ArrowDown size={14} />
                </button>
              </Magnet>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#e1d9d2]/70 text-[#e1d9d2] text-xs uppercase tracking-widest font-semibold hover:bg-[#e1d9d2] hover:text-[#321e12] transition-colors"
              >
                All Collections <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Editorial Highlights Strip */}
      {highlights.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 pt-10 pb-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {highlights.map((item, idx) => (
              <SpotlightCard
                key={idx}
                className="bg-white/75 rounded-2xl border border-[#d6cdc2] p-5 shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#F3F1ED] text-[#321e12] shrink-0">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#321e12]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6b5d52] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* Filter & Sort Controls */}
      <div
        id="collection-catalog"
        className="max-w-7xl mx-auto px-6 pt-8 pb-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div className="flex flex-wrap items-center gap-2">
          {showSizes && (
            <>
              <span className="text-xs uppercase tracking-widest text-[#847a71] mr-1">
                Size:
              </span>
              {SIZES.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                      active
                        ? "bg-[#321e12] text-[#e1d9d2] border-[#321e12]"
                        : "bg-white/80 text-[#321e12] border-[#d6cdc2] hover:border-[#321e12]"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#847a71]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${category}...`}
              className="w-full pl-9 pr-8 py-2 rounded-full bg-white/85 border border-[#d6cdc2] text-sm text-[#321e12] placeholder-[#847a71] focus:outline-none focus:border-[#321e12]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#847a71] hover:text-[#321e12]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort collection"
            className="px-4 py-2 rounded-full bg-white/85 border border-[#d6cdc2] text-sm text-[#321e12] focus:outline-none focus:border-[#321e12]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <ProductGrid
        category={category}
        cardBgClass="bg-white"
        searchQuery={searchQuery}
        sortBy={sortBy}
        selectedSize={selectedSize === "All" ? null : selectedSize}
      />

      {/* Continue Exploring Other Collections */}
      {otherCollections.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-6">
            <ShinyText
              text="CONTINUE EXPLORING"
              className="text-xs uppercase tracking-[0.22em] font-semibold"
            />
            <h2 className="text-2xl md:text-3xl text-[#321e12] font-[futura] mt-1">
              More From Moonlit Threads
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherCollections.map((col) => (
              <SpotlightCard
                key={col.to}
                onClick={() => navigate(col.to)}
                className="cursor-pointer relative h-64 md:h-72 rounded-2xl overflow-hidden border border-[#d6cdc2] group"
              >
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#e1d9d2]/85">
                      {col.tag}
                    </p>
                    <h3 className="text-2xl md:text-3xl font-[futura] mt-1">
                      {col.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full group-hover:bg-white group-hover:text-[#321e12] transition-colors">
                    Discover <ArrowRight size={14} />
                  </span>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CollectionPage;
