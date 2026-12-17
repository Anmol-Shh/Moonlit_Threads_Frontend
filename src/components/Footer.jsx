import { Link, useNavigate } from "react-router-dom";
import BgLogo from "../assets/Moonlit_Threads.png";
import "../index.css";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[var(--color-dark-brown)] text-[#e1d9d2] border-t border-[#8c755d]/30">
      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        {/* Upper Editorial Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-10 border-b border-[#e1d9d2]/15">
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <img
              src={BgLogo}
              alt="Moonlit Threads Crest"
              className="w-40 md:w-48 h-auto object-contain"
            />
          </div>

          <div className="md:col-span-8 text-center md:text-left space-y-4">
            <h2 className="font-[Leo] text-3xl sm:text-4xl md:text-5xl text-white tracking-wide uppercase">
              Crafted for Timeless Style
            </h2>
            <p className="text-sm md:text-base text-[#e1d9d2]/80 max-w-xl mx-auto md:mx-0 leading-relaxed font-[futura]">
              Discover tailored outerwear, runway silhouettes, and signature
              fragrances curated for modern wardrobes.
            </p>
            <div className="pt-1">
              <button
                onClick={() => navigate("/ContactUs")}
                className="footer__demo-button"
              >
                CONTACT US <span className="footer__arrow">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 text-center sm:text-left">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#a8927c] mb-3 font-semibold">
              Collections
            </p>
            <ul className="space-y-2.5 text-sm font-[futura]">
              <li>
                <Link to="/shop" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  SHOP ALL
                </Link>
              </li>
              <li>
                <Link to="/shop/men" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  MEN&apos;S COLLECTION
                </Link>
              </li>
              <li>
                <Link to="/shop/women" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  WOMEN&apos;S COLLECTION
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#a8927c] mb-3 font-semibold">
              Atelier
            </p>
            <ul className="space-y-2.5 text-sm font-[futura]">
              <li>
                <Link to="/fragrance" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  FRAGRANCE
                </Link>
              </li>
              <li>
                <Link to="/Latest" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  LATEST DROPS
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  SHOPPING BAG
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#a8927c] mb-3 font-semibold">
              Client Care
            </p>
            <ul className="space-y-2.5 text-sm font-[futura]">
              <li>
                <Link to="/dashboard" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  MY ACCOUNT
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  SIGN IN
                </Link>
              </li>
              <li>
                <Link to="/ContactUs" className="hover:text-white hover:underline underline-offset-4 transition-colors">
                  CLIENT SERVICES
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Meta Row */}
        <div className="border-t border-[#e1d9d2]/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-[#e1d9d2]/75">
          <span>© {new Date().getFullYear()} Moonlit Threads Atelier</span>
          <div className="flex flex-wrap justify-center gap-6">
            <span>Complimentary Express Shipping</span>
            <span>Authenticity Guaranteed</span>
          </div>
        </div>
      </div>

      {/* Seamless Marquee */}
      <div className="marquee">
        <div className="marquee__inner">
          <span>MOONLIT THREADS — LUXURY OUTERWEAR &amp; SIGNATURE FRAGRANCES.</span>
          <span>NEW SEASON ARRIVALS NOW LIVE IN MEN&apos;S &amp; WOMEN&apos;S COLLECTIONS.</span>
          <span>TAILORED SILHOUETTES CRAFTED IN ITALY &amp; ENGLAND.</span>
          <span>DISCOVER THE LATEST DROP TODAY.</span>
          <span>MOONLIT THREADS — LUXURY OUTERWEAR &amp; SIGNATURE FRAGRANCES.</span>
          <span>NEW SEASON ARRIVALS NOW LIVE IN MEN&apos;S &amp; WOMEN&apos;S COLLECTIONS.</span>
          <span>TAILORED SILHOUETTES CRAFTED IN ITALY &amp; ENGLAND.</span>
          <span>DISCOVER THE LATEST DROP TODAY.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
