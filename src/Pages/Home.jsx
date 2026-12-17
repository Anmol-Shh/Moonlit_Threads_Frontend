import { useLayoutEffect, useRef } from "react";
import Header from "../components/Header";
import "../index.css";
import MainImg from "../assets/img1.avif";
import { Link, useNavigate } from "react-router-dom";
import blaze1 from "../assets/blaze1prim.jpg";
import blaze2 from "../assets/blaze2.jpg";
import blaze4 from "../assets/blaze4.webp";
import blaze1Sec from "../assets/blaze1-sec.jpg";
import blaze2Sec from "../assets/blaze2-sec.jpg";
import blaze4Sec from "../assets/blaze4-sec.webp";
import zoomImg from "../assets/Rampwalk3.jpg";
import collection1 from "../assets/collectionsBurberry.webp";
import collection2 from "../assets/collectionsVersace.avif";
import collection3 from "../assets/collectionsBurberryMen.webp";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "../components/Footer.jsx";

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const navigate = useNavigate();
  const img_container = useRef(null);
  const img = useRef(null);
  const text1 = useRef(null);
  const text2 = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!img_container.current || !img.current || !text1.current || !text2.current) {
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: img_container.current,
          pin: img_container.current,
          scrub: 2,
          start: "0% 0%",
          end: "+=2000px",
        },
      });

      tl.to(img.current, { transform: "translateZ(200px)", duration: 1.5 })
        .to(text1.current, { y: -800, duration: 1 }, "-=0.9")
        .to(text2.current, { y: -800, duration: 1 }, "-=1");
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="w-full overflow-x-hidden">
        <Header />

        {/* Hero Section */}
        <main className="relative">
          <img
            className="w-full h-[65vh] md:h-[85vh] object-cover object-top"
            src={MainImg}
            alt="Moonlit Threads Editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end items-center text-center px-6 pb-10 md:pb-14">
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-[#e1d9d2]/90 mb-2 font-[futura]">
              Autumn · Winter Atelier
            </p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl text-white font-[Eu] tracking-wide mb-6">
              Elevated Outerwear &amp; Scents
            </h1>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => navigate("/shop")}
                className="px-7 py-3 rounded-full bg-[#e1d9d2] text-[#321e12] text-sm uppercase tracking-wider font-[futura] hover:bg-white transition-colors"
              >
                Shop Collection
              </button>
              <button
                onClick={() => navigate("/Latest")}
                className="px-7 py-3 rounded-full border border-[#e1d9d2] text-[#e1d9d2] text-sm uppercase tracking-wider font-[futura] hover:bg-[#e1d9d2] hover:text-[#321e12] transition-colors"
              >
                Latest Drops
              </button>
            </div>
          </div>
        </main>

        {/* Featured Categories */}
        <section className="section-2 w-full">
          <div className="w-full flex justify-center">
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Shop Section */}
            <div className="article-blaze">
              <Link className="link" to="/shop">
                MEN &amp; WOMEN
              </Link>
              <div
                onClick={() => navigate("/Latest")}
                className="image-container cursor-pointer"
              >
                <img className="default-image" src={blaze1} alt="Latest Drops" />
                <img className="hover-image" src={blaze1Sec} alt="Latest Drops hover" />
                <div className="overlay">
                  <div className="overlay-text">Latest Drops →</div>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="article-blaze">
              <Link className="link" to="/ContactUs">
                CONTACT US
              </Link>
              <div
                onClick={() => navigate("/ContactUs")}
                className="image-container cursor-pointer"
              >
                <img className="default-image" src={blaze2} alt="Contact Us" />
                <img className="hover-image" src={blaze2Sec} alt="Contact Us hover" />
                <div className="overlay">
                  <div className="overlay-text">Client Services →</div>
                </div>
              </div>
            </div>

            {/* Fragrance Section */}
            <div className="article-blaze">
              <Link className="link" to="/fragrance">
                FRAGRANCE
              </Link>
              <div
                onClick={() => navigate("/fragrance")}
                className="image-container cursor-pointer"
              >
                <img className="default-image" src={blaze4} alt="Fragrance" />
                <img className="hover-image" src={blaze4Sec} alt="Fragrance hover" />
                <div className="overlay">
                  <div className="overlay-text">Fragrance →</div>
                </div>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Editorial Zoom */}
        <div className="section-3main">
          <section
            ref={img_container}
            className="section-3 perspective mt-16 flex justify-center h-screen items-center relative"
          >
            <img ref={img} className="image w-full h-full object-cover" src={zoomImg} alt="Runway" />
            <div className="absolute inset-0 bg-black/45 pointer-events-none" />
            <div className="slide-image absolute text-white flex flex-col items-center justify-center px-4 text-center z-10">
              <h1
                ref={text1}
                className="text-[40px] md:text-[100px] leading-tight"
              >
                <span className="text-stroke">There&apos;s</span> a Lot More
              </h1>
              <p ref={text2} className="opacity-85 text-[20px] text-center">
                To meet your Luxurious Temptations
              </p>
            </div>
          </section>
        </div>

        {/* Collections */}
        <div id="collections">
          <div
            onClick={() => navigate("/Latest")}
            className="relative cursor-pointer group overflow-hidden"
          >
            <img
              className="cols-image w-full h-[70vh] md:h-screen object-cover object-top transition-transform duration-700 group-hover:scale-105"
              src={collection1}
              alt="Winter Drop"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
            <div className="main-img text-overlay absolute top-1/3 w-full text-white text-[50px] md:text-[130px] pointer-events-none">
              Winter Drop
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2">
            <div
              onClick={() => navigate("/shop/women")}
              className="relative cursor-pointer group overflow-hidden"
            >
              <img
                className="cols-image w-full h-[65vh] md:h-[80vh] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                src={collection2}
                alt="Women's Collection"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/85 transition-colors" />
              <div className="absolute bottom-8 left-0 right-0 text-center text-white font-[futura] text-3xl md:text-5xl tracking-wide pointer-events-none">
                Women&apos;s Collection
              </div>
            </div>
            <div
              onClick={() => navigate("/shop/men")}
              className="relative cursor-pointer group overflow-hidden"
            >
              <img
                className="cols-image w-full h-[65vh] md:h-[80vh] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                src={collection3}
                alt="Men's Collection"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/85 transition-colors" />
              <div className="absolute bottom-8 left-0 right-0 text-center text-white font-[futura] text-3xl md:text-5xl tracking-wide pointer-events-none">
                Men&apos;s Collection
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Home;
