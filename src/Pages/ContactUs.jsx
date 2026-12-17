import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Loader, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import Swal from "sweetalert2";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BlurText from "../components/reactbits/BlurText";
import ShinyText from "../components/reactbits/ShinyText";
import SpotlightCard from "../components/reactbits/SpotlightCard";
import Magnet from "../components/reactbits/Magnet";

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  region: "",
  eventType: "",
  referralSource: "",
};

const ContactUs = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/form/submit`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        Swal.fire({
          icon: "success",
          title: "Inquiry Received",
          text: "Thank you for reaching out. Our Moonlit Threads concierge team will respond shortly.",
          confirmButtonColor: "#5A7061",
          timer: 4000,
        });
        setFormData(INITIAL_FORM);
      } else {
        Swal.fire({
          icon: "error",
          title: "Unable to Submit",
          text: result.message || "Something went wrong. Please try again.",
          confirmButtonColor: "#321e12",
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Connection Error",
        text: "An error occurred while submitting the form. Please try again later.",
        confirmButtonColor: "#321e12",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl bg-[#F3F1ED]/70 border border-[#d6cdc2] text-sm text-[#321e12] placeholder-[#847a71] focus:outline-none focus:border-[#321e12] focus:bg-white transition-colors";
  const labelClass =
    "block text-xs uppercase tracking-wider font-semibold text-[#321e12] mb-1.5";

  return (
    <>
      <Header />

      <div className="bg-[#F3F1ED] py-10 md:py-14 px-4 md:px-10">
        <div className="max-w-6xl mx-auto">
          {/* Editorial Heading */}
          <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center">
            <ShinyText
              text="CLIENT CONCIERGE · ATELIER"
              className="text-xs uppercase tracking-[0.25em] font-semibold mb-2"
            />
            <BlurText
              text="Get in Touch"
              className="mensHeader text-4xl sm:text-5xl md:text-6xl text-[#321e12] justify-center mb-3"
            />
            <p className="text-sm md:text-base text-[#6b5d52] leading-relaxed">
              Connect with our styling and client care specialists for bespoke
              tailoring, sizing guidance, private viewings, or order support.
            </p>
          </div>

          {/* 12-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Concierge Info Cards */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 space-y-4"
            >
              <SpotlightCard className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#F3F1ED] text-[#321e12] shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-[#321e12]">
                      Private Styling &amp; Bespoke
                    </h2>
                    <p className="text-xs text-[#6b5d52] mt-1.5 leading-relaxed">
                      One-on-one consultations for custom outerwear measurements,
                      wardrobe curation, and runway piece reservations.
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="bg-white rounded-2xl border border-[#dfd7cc] p-6 shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F3F1ED] text-[#5A7061] shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#321e12]">
                        Client Services Email
                      </p>
                      <p className="text-sm text-[#6b5d52] mt-0.5">
                        concierge@moonlitthreads.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F3F1ED] text-[#5A7061] shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#321e12]">
                        Direct Atelier Line
                      </p>
                      <p className="text-sm text-[#6b5d52] mt-0.5">
                        +91 98100 00000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F3F1ED] text-[#5A7061] shrink-0">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#321e12]">
                        Concierge Hours
                      </p>
                      <p className="text-sm text-[#6b5d52] mt-0.5">
                        Mon – Sat · 10:00 AM – 7:00 PM IST
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#F3F1ED] text-[#5A7061] shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#321e12]">
                        Flagship Studio
                      </p>
                      <p className="text-sm text-[#6b5d52] mt-0.5">
                        New Delhi · Worldwide Insured Dispatch
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* Right: Inquiry Form */}
            <motion.form
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              onSubmit={handleSubmit}
              className="lg:col-span-7 bg-white rounded-2xl border border-[#dfd7cc] shadow-sm p-6 md:p-8 space-y-5"
            >
              <div className="border-b border-[#ebe4da] pb-4">
                <h2 className="text-xl font-bold text-[#321e12] font-[futura]">
                  Send an Inquiry
                </h2>
                <p className="text-xs text-[#847a71] mt-1">
                  All fields marked with * are required. We typically respond within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className={labelClass}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className={labelClass}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    title="Please enter a valid 10-digit phone number"
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="region" className={labelClass}>
                    Region *
                  </label>
                  <select
                    id="region"
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select Region</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="North America">North America</option>
                    <option value="South America">South America</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="eventType" className={labelClass}>
                    Inquiry Type *
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleInputChange}
                    className={inputClass}
                    required
                  >
                    <option value="">Select Inquiry Type</option>
                    <option value="Private Styling">Private Styling</option>
                    <option value="Bespoke Tailoring">Bespoke Tailoring</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Press & Partnerships">
                      Press &amp; Partnerships
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="referralSource" className={labelClass}>
                  How did you hear about us? *
                </label>
                <select
                  id="referralSource"
                  name="referralSource"
                  value={formData.referralSource}
                  onChange={handleInputChange}
                  className={inputClass}
                  required
                >
                  <option value="">Select Source</option>
                  <option value="Google">Google</option>
                  <option value="Instagram">Instagram</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Referred by a friend">
                    Referred by a Friend
                  </option>
                </select>
              </div>

              <div className="pt-2">
                <Magnet padding={24} magnetStrength={5} className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#321e12] hover:bg-[#4b2e1c] text-[#e1d9d2] text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-sm disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <Loader size={16} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </Magnet>
              </div>
            </motion.form>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ContactUs;
