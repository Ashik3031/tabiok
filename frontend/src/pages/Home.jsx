import { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Leaf, ShieldCheck } from "lucide-react";
import Hero from "../components/Hero";
import ShopbyCategory from "../components/ShopbyCategory";
import Bannersection from "../components/Bannersection";
import NewsletterSignup from "../components/NewsletterSignup";
import ProductCard from "./ProductShowcase/ProductCard";
import { selectProductsWrapped } from "../features/product/productSlice";
import ProductShowcase from "./ProductShow";

const TABS = ["Best Sellers", "New Arrivals"];

function Home() {
  const products = useSelector(selectProductsWrapped);
  const [activeTab, setActiveTab] = useState("Best Sellers");

  const allProducts = useMemo(() => {
    const wrapped = Array.isArray(products) ? products : [];
    return wrapped.map((entry) => entry.product || entry);
  }, [products]);

  // Simulate tab filtering — Best Sellers = first 6, New Arrivals = last 6
  const displayedProducts = useMemo(() => {
    if (activeTab === "New Arrivals") {
      return [...allProducts].reverse().slice(0, 6);
    }
    return allProducts.slice(0, 6);
  }, [allProducts, activeTab]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll(".reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* Sticky Hero — sits at z-0 */}
      <Hero />

      {/* ── Overlap Content Panel ── slides up over the sticky hero on scroll */}
      <div className="relative z-10 bg-[color:var(--color-cream-50)] rounded-t-[32px] -mt-8 shadow-[0_-12px_60px_rgba(0,0,0,0.15)] pb-10">

        {/* ── ProductShow Showcase ── */}
        <ProductShowcase />

        {/* ── "Find your supplement" product section ── */}
        <section className="section-shell pt-4 pb-4 reveal">
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-forest-500)]">
                Our range
              </p>
              <h2 className="brand-heading mt-2 text-3xl md:text-4xl text-[color:var(--color-forest-900)]">
                Find your supplement.
              </h2>
            </div>

            {/* Filter Tabs — top-right */}
            <div className="flex items-center gap-2 mt-1">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-[color:var(--color-forest-900)] text-[color:var(--color-cream-50)] shadow-md"
                      : "bg-[color:var(--color-cream-100)] text-[color:var(--color-ink-600)] hover:bg-[color:var(--color-border)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
              <Link
                to="/products"
                className="ml-2 inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--color-forest-500)] hover:text-[color:var(--color-forest-900)] transition-colors"
              >
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {displayedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>

        {/* ── Promise / Trust block ── */}
        <section className="section-shell reveal rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-white)] p-6 shadow-[var(--shadow-soft)] md:p-8 mt-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--color-forest-500)]">
                Thabioka promise
              </p>
              <h2 className="brand-heading mt-2 text-2xl text-[color:var(--color-forest-900)] sm:text-3xl">
                Crafted for modern homes and export-ready kitchens.
              </h2>
            </div>
            <Link to="/about" className="brand-button-secondary px-4 py-2 text-sm font-semibold">
              Discover our story
            </Link>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { icon: BadgeCheck, title: "100% preservative-free", copy: "Every pouch is sealed with care for flavour and shelf life." },
              { icon: ShieldCheck, title: "FSSAI & Halal certified", copy: "Trusted by buyers who value quality and compliance." },
              { icon: Leaf, title: "Made for convenience", copy: "Quick-to-cook meals with a premium Malabar finish." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-[18px] border border-[color:var(--color-border)] bg-[color:var(--color-cream-50)] p-4">
                  <div className="inline-flex rounded-full bg-[color:var(--color-forest-900)] p-2 text-[color:var(--color-cream-50)]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-semibold text-[color:var(--color-forest-900)]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[color:var(--color-ink-600)]">{item.copy}</p>
                </div>
              );
            })}
          </div>
        </section>

        <ShopbyCategory />

        <Bannersection />

        {/* ── Brand Story stat block ── */}
        <section className="section-shell reveal rounded-[28px] bg-[color:var(--color-forest-900)] p-8 text-[color:var(--color-cream-50)] md:p-10 mt-6">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--color-gold-300)]">
                The taste of Malabar
              </p>
              <h2 className="brand-heading mt-3 text-3xl sm:text-4xl">
                Rooted in Kerala, crafted for the modern table.
              </h2>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-[color:var(--color-cream-100)]">
                Thabioka brings together traditional spice blends, ready-to-cook meats and instant biriyani formats in premium export-ready packaging.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
              {[
                ["6–12", "months\nshelf life"],
                ["100%", "preservative\nfree"],
                ["Export", "ready"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col items-center justify-center h-full rounded-[18px] border border-white/15 bg-white/10 p-4 text-center">
                  <div className="brand-heading text-2xl whitespace-pre-line">{value}</div>
                  <div className="mt-1 text-sm uppercase tracking-[0.18em] text-[color:var(--color-cream-100)] whitespace-pre-line">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSignup />
      </div>
    </div>
  );
}

export default Home;
