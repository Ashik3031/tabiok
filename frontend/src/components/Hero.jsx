import { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Search,
  User,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ArrowRight
} from "lucide-react";
import { AppContext } from "../context/AppContext";

import heroHandImg from "../../public/images/hero1.png";
import heroLeafImg from "../../public/images/hero2.png";
import heroImg from "../../public/images/hero3.png";

const Hero = () => {
  const navigate = useNavigate();
  const { userData } = useContext(AppContext);

  const [activeSlide, setActiveSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener — compress navbar at scrollY > 20
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const slides = [
    {
      id: 1,
      eyebrow: "Formulations",
      titlePrefix: "Authentic Kerala Flavor, ",
      italicWords: "Ready in Minutes",
      cta: "Shop Now",
      href: "/products",
      image: heroHandImg
    },
    {
      id: 2,
      eyebrow: "Staples",
      titlePrefix: "Freshly Ground.",
      italicWords: "Naturally Flavorful.",
      cta: "Explore Collection",
      href: "/products",
      image: heroLeafImg
    },
    {
      id: 3,
      eyebrow: "Essentials",
      titlePrefix: "From the Heart of Malabar",
      italicWords: "to Your Kitchen.",
      cta: "View All",
      href: "/products",
      image: heroImg
    }
  ];

  // Auto-play slides
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/c?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    {
      label: "Shop",
      dropdown: [
        { name: "All Products", path: "/products" },
        { name: "Latest Collection", path: "/collection" }
      ]
    },
    {
      label: "Collections",
      dropdown: [
        { name: "Ready to Cook", path: "/c" },
        { name: "Ready to Eat", path: "/c" },
        { name: "Spices", path: "/c" },
        { name: "Flours", path: "/c" }
      ]
    },
    {
      label: "Pages",
      dropdown: [
        { name: "About Us", path: "/about" },
        { name: "FAQs", path: "/faq" }
      ]
    }
  ];

  return (
    <section className="w-full sticky top-0 z-0">
      <div className="overflow-hidden relative h-[100svh] min-h-[600px] max-h-[900px] flex flex-col">

        {/* ── Full-width hero image with overlay ── */}
        <div className="absolute inset-0 z-0">
          <img
            key={slides[activeSlide].id}
            src={slides[activeSlide].image}
            alt="Hero banner"
            className="w-full h-full object-cover select-none animate-fade-in"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/20" />
        </div>

        {/* ── Floating Navbar ── */}
        <header
          className={`relative z-20 mx-4 md:mx-6 bg-[#072211]/92 backdrop-blur-md rounded-2xl border border-white/10 px-4 md:px-8 flex items-center justify-between text-white shadow-xl transition-all duration-300 ease-in-out ${
            scrolled ? "mt-3 py-2" : "mt-5 py-4"
          }`}
        >
          {/* Left Nav (Desktop) — title case, no uppercase */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <div key={link.label} className="relative group">
                <button className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm font-medium py-1.5 transition-colors">
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-50 group-hover:rotate-180 transition-transform duration-200" />
                </button>
                <div className="absolute left-0 top-full mt-2 w-48 bg-[#072211] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-1.5 overflow-hidden">
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block px-4 py-2.5 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          {/* Hamburger (Mobile/Tablet) */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Center Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link
              to="/"
              className="brand-heading text-2xl md:text-3xl text-white font-normal lowercase tracking-tight hover:opacity-80 transition-opacity"
            >
              thabioka
            </Link>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Search — plain text + icon, no box */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-text group"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What are you looking for?"
                className="bg-transparent text-xs text-white placeholder-white/50 outline-none w-40 lg:w-52"
              />
              <button type="submit" className="shrink-0 text-white/60 hover:text-white transition-colors">
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Profile */}
            <Link
              to={userData ? "/profile" : "/login"}
              className="p-1.5 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white"
              aria-label="Profile"
            >
              <User className="h-5 w-5" />
            </Link>

            {/* Cart — plain icon, no badge */}
            <Link
              to="/cart"
              className="p-1.5 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
            </Link>
          </div>
        </header>

        {/* ── Centered Typography & CTA ── */}
        <div
          key={activeSlide}
          className="relative z-10 flex-1 flex flex-col items-start justify-center text-left px-6 sm:px-10 lg:px-16 py-10 md:py-16 animate-fade-in"
        >
          <p className="brand-heading text-[10px] md:text-xs font-semibold uppercase tracking-[0.3em] text-white/80 mb-4">
            {slides[activeSlide].eyebrow}
          </p>

          <h1 className="brand-heading text-4xl sm:text-5xl md:text-6xl lg:text-[70px] text-white font-normal leading-[1.08] tracking-tight max-w-3xl drop-shadow-lg">
            {slides[activeSlide].titlePrefix}
            <span className="italic">{slides[activeSlide].italicWords}</span>
          </h1>

          <div className="mt-8">
            <Link
              to={slides[activeSlide].href}
              className="inline-flex items-center gap-4 bg-[#d2f190] text-black font-semibold pl-6 pr-2 py-2 rounded-full hover:bg-[#c5e67e] transition-all duration-300 hover:scale-105 shadow-xl group"
            >
              <span className="text-xs md:text-sm tracking-wide">{slides[activeSlide].cta}</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-[#d2f190] group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* ── Bottom Controls ── */}
        <div className="relative z-10 px-6 md:px-10 pb-7 flex items-center justify-between w-full">
          {/* Slide Indicator */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-white/70 tabular-nums">
              {String(slides[activeSlide].id).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="w-24 md:w-36 h-px bg-white/20 relative overflow-hidden rounded-full">
              <div
                className="absolute left-0 top-0 h-full bg-white rounded-full transition-all duration-700 ease-out"
                style={{ width: `${((activeSlide + 1) / slides.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveSlide((p) => (p - 1 + slides.length) % slides.length)}
              className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/20 hover:border-white/50 bg-black/15 hover:bg-black/30 text-white/80 hover:text-white backdrop-blur-sm transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActiveSlide((p) => (p + 1) % slides.length)}
              className="flex items-center justify-center w-9 h-9 rounded-xl border border-white/20 hover:border-white/50 bg-black/15 hover:bg-black/30 text-white/80 hover:text-white backdrop-blur-sm transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

      {/* ── Mobile Drawer ── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-80 max-w-full bg-[#072211] border-r border-white/10 h-full flex flex-col justify-between p-6 text-white shadow-2xl z-10">
            <div>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <span className="brand-heading text-xl lowercase tracking-tight">thabioka</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile search */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 border-b border-white/10 pb-3 mb-6">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="bg-transparent text-sm text-white placeholder-white/40 outline-none flex-1"
                />
                <button type="submit" className="text-white/60">
                  <Search className="h-4 w-4" />
                </button>
              </form>

              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <div key={link.label} className="flex flex-col gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
                      {link.label}
                    </span>
                    <div className="flex flex-col gap-2 pl-1">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className="text-sm text-white/80 hover:text-white transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
            </div>
            <div className="pt-6 border-t border-white/10 text-xs text-white/30 uppercase tracking-wider">
              © Thabioka Luxury Closet
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default Hero;
