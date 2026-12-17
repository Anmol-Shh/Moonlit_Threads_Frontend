import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductGrid from "../components/ProductGrid";
import BlurText from "../components/reactbits/BlurText";
import ShinyText from "../components/reactbits/ShinyText";
import "../index.css";

const CATEGORIES = [
  { label: "All", value: null },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Fragrance", value: "fragrance" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    const q = searchParams.get("q") || "";
    setSearchQuery(q);
  }, [searchParams]);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val });
    } else {
      setSearchParams({});
    }
  };

  return (
    <>
      <Header />
      <div className="px-6 pt-10 pb-4 max-w-7xl mx-auto">
        <div className="text-center mb-8 flex flex-col items-center">
          <ShinyText
            text="MOONLIT THREADS ATELIER"
            className="text-xs uppercase tracking-[0.25em] font-semibold mb-2"
          />
          <BlurText
            text="Shop Collection"
            className="mensHeader text-[38px] md:text-[64px] text-[var(--color-dark-brown)] justify-center"
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-4">
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.value;
              return (
                <button
                  key={cat.label}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-[futura] transition-colors ${
                    active
                      ? "bg-[var(--color-dark-brown)] text-[var(--color-light-beige)]"
                      : "bg-[var(--color-light-gray-tan)] text-[var(--color-dark-brown)] hover:bg-[var(--color-tan)]"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-grayish-brown)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search pieces..."
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white/80 border border-[var(--color-tan)] text-sm text-[var(--color-dark-brown)] placeholder-[var(--color-grayish-brown)] focus:outline-none focus:border-[var(--color-dark-brown)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-grayish-brown)] hover:text-[var(--color-dark-brown)]"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="px-4 py-2 rounded-full bg-white/80 border border-[var(--color-tan)] text-sm text-[var(--color-dark-brown)] focus:outline-none focus:border-[var(--color-dark-brown)]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <ProductGrid
        category={selectedCategory}
        cardBgClass="bg-[#f6f6f6]"
        searchQuery={searchQuery}
        sortBy={sortBy}
      />
      <Footer />
    </>
  );
};

export default Shop;
