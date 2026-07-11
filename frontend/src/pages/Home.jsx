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
                Discover Authentic Flavours.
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
       <section className="mt-6">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="rounded-3xl bg-[color:var(--color-forest-900)] px-6 py-10 text-[color:var(--color-cream-50)] sm:px-8 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
        {/* Content */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--color-gold-300)]">
            The Taste of Malabar
          </p>

          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Rooted in Kerala,
            <br className="hidden sm:block" />
            Crafted for Every Table.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[color:var(--color-cream-100)] sm:text-base">
            Premium spices, ready-to-cook products, and authentic biriyani
            essentials made with traditional recipes and modern quality
            standards.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "6–12", label: "Months Shelf Life" },
            { value: "100%", label: "Preservative Free" },
            { value: "Export", label: "Ready" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center"
            >
              <h3 className="text-xl font-semibold sm:text-2xl">
                {item.value}
              </h3>

              <p className="mt-2 text-[11px] uppercase tracking-wider text-[color:var(--color-cream-100)] sm:text-xs">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
</section>


        <NewsletterSignup />
      </div>
    </div>
  );
}

export default Home;
