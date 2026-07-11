import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";
import { fetchCategories } from "../features/category/categorySlice";
import { getAllProducts } from "../features/product/productSlice";

const normalizeText = (value) => String(value || "").trim().toLowerCase();

const getImageUrl = (product) => {
  const candidates = [
    product?.image,
    product?.images?.[0],
    product?.imageUrl,
    product?.thumbnail,
    product?.product?.image,
    product?.product?.images?.[0],
  ];

  return candidates.find(Boolean) || "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80";
};

const getPrice = (product) => Number(product?.price ?? product?.salePrice ?? product?.offerPrice ?? 0);
const getSalePrice = (product) => Number(product?.salePrice ?? product?.offerPrice ?? product?.price ?? 0);

function ProductCard({ product }) {
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();
  const salePrice = getSalePrice(product);
  const originalPrice = getPrice(product);
  const hasDiscount = salePrice > 0 && originalPrice > salePrice;
  const discountPct = hasDiscount ? Math.round(((originalPrice - salePrice) / originalPrice) * 100) : 0;
  const productId = product?._id || product?.id || product?.slug || "";

  const handleCardOpen = () => {
    if (!productId) return;
    navigate(`/product/${productId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleCardOpen();
    }
  };

  return (
    <article className="group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-[24px] border border-[#E8E2D6] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition hover:shadow-[0_16px_36px_rgba(29,77,46,0.12)] snap-start">
      <div className="relative">
        <div className="absolute right-3 top-3 z-20 flex gap-2">
          <Link
            to="/wishlist"
            onClick={(event) => event.stopPropagation()}
            aria-label="Go to wishlist"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[color:var(--color-forest-900)] shadow-sm backdrop-blur transition hover:bg-white"
          >
            <Heart className="h-4 w-4" />
          </Link>
          <Link
            to="/cart"
            onClick={(event) => event.stopPropagation()}
            aria-label="Go to cart"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/90 text-[color:var(--color-forest-900)] shadow-sm backdrop-blur transition hover:bg-white"
          >
            <ShoppingCart className="h-4 w-4" />
          </Link>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={handleCardOpen}
          onKeyDown={handleCardKeyDown}
          className="cursor-pointer"
        >
          <div className="relative overflow-hidden bg-[#F8F5EF]">
            {hasDiscount && (
              <span className="absolute left-3 top-3 z-10 rounded-md bg-[#1D4D2E] px-2.5 py-1 text-xs font-bold text-white">
                -{discountPct}%
              </span>
            )}
            <img
              src={getImageUrl(product)}
              alt={product.name || product.title || "Product"}
              className="h-64 w-full object-contain p-4 transition duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </div>

          <div className="flex flex-1 flex-col gap-2.5 p-5">
            <h4 className="line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-tight text-[color:var(--color-forest-900)]">
              {product.name || product.title || "Signature pick"}
            </h4>

            <div className="flex items-center gap-2">
              {hasDiscount ? (
                <>
                  <span className="text-sm text-slate-400 line-through">₹{originalPrice.toFixed(2)}</span>
                  <span className="text-lg font-bold text-[color:var(--color-forest-900)]">₹{salePrice.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-lg font-bold text-[color:var(--color-forest-900)]">₹{(originalPrice || salePrice).toFixed(2)}</span>
              )}
            </div>

            <div className="mt-auto flex items-center gap-2 pt-1">
              <div className="relative">
                <select
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="h-11 appearance-none rounded-full border border-[#E8E2D6] bg-white pl-4 pr-8 text-sm font-medium text-[color:var(--color-forest-900)] outline-none"
                >
                  {Array.from({ length: 9 }).map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
                <ChevronRight className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rotate-90 text-[color:var(--color-forest-500)]" />
              </div>
              <Link
                to="/cart"
                onClick={(event) => event.stopPropagation()}
                aria-label="Go to cart"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1D4D2E] text-white transition hover:bg-[#163b23]"
              >
                <ShoppingCart className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function CategoryRow({ category, reversed }) {
  const scrollerRef = useRef(null);

  const scrollByAmount = (dir) => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollBy({ left: dir * (node.clientWidth * 0.8), behavior: "smooth" });
  };

  const textBlock = (
    <div className="flex flex-col justify-center gap-6 lg:w-[300px] lg:shrink-0">
      <div>
        <h2 className="brand-heading text-3xl leading-[1.05] text-[color:var(--color-forest-900)] sm:text-4xl">
          Most
          <br />
          Popular
          <br />
          {category.name}
        </h2>
      </div>

      <Link
        to={`/c/${category.id}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1D4D2E] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#163b23]"
      >
        View All
      </Link>

      <p className="text-2xl font-extrabold tracking-tight text-[color:var(--color-forest-500)]">
        {category.name}
      </p>
    </div>
  );

  const productsBlock = (
    <div className="relative min-w-0 flex-1">
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {category.products.map((product) => (
          <ProductCard key={product._id || product.id} product={product} />
        ))}
      </div>

      {category.products.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scrollByAmount(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E2D6] bg-white text-[color:var(--color-forest-900)] shadow-sm transition hover:bg-[#F8F5EF]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => scrollByAmount(1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E2D6] bg-white text-[color:var(--color-forest-900)] shadow-sm transition hover:bg-[#F8F5EF]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex flex-col gap-8 rounded-[32px] border border-[#E8E2D6] bg-[#F8F5EF] p-6 sm:p-8 lg:flex-row lg:items-stretch">
      {reversed ? (
        <>
          {productsBlock}
          {textBlock}
        </>
      ) : (
        <>
          {textBlock}
          {productsBlock}
        </>
      )}
    </div>
  );
}

export default function ShopbyCategory() {
  const dispatch = useDispatch();
  const { items: categories = [], loading: categoriesLoading, error: categoriesError } = useSelector((state) => state.category);
  const { items: productItems = [], loading: productsLoading } = useSelector((state) => state.products);

  useEffect(() => {
    if (!categories.length) dispatch(fetchCategories());
    if (!productItems.length) dispatch(getAllProducts());
  }, [dispatch, categories.length, productItems.length]);

  const showcaseCategories = useMemo(() => {
    const cats = Array.isArray(categories) ? categories : [];
    const topOnly = cats.filter((cat) => !cat.parent);
    const base = (topOnly.length ? topOnly : cats).slice(0, 6);

    const normalizedProducts = (productItems || []).map((entry) => entry?.product || entry);

    return base.map((cat) => {
      const categoryId = String(cat._id || cat.id || "");
      const categoryName = String(cat.label || cat.name || "Category");
      const categorySlug = normalizeText(cat.slug || cat.name || categoryName);
      const categoryDescription = String(
        cat.description || cat.meta?.description || `Premium picks curated for ${categoryName.toLowerCase()}.`
      );

      const matchedProducts = normalizedProducts.filter((product) => {
        const productCategoryId = String(product?.category?._id || product?.categoryId || product?.category_id || product?.category || "");
        const productCategoryName = normalizeText(product?.category?.name || product?.category?.label || product?.categoryName || product?.category || "");
        const productCategorySlug = normalizeText(product?.category?.slug || product?.slug || "");

        return (
          (categoryId && productCategoryId && productCategoryId === categoryId) ||
          (productCategoryName && (productCategoryName.includes(categorySlug) || categorySlug.includes(productCategoryName))) ||
          (productCategorySlug && (productCategorySlug.includes(categorySlug) || categorySlug.includes(productCategorySlug))) ||
          (categoryName && productCategoryName === normalizeText(categoryName))
        );
      });

      return {
        id: categoryId || categoryName,
        name: categoryName,
        description: categoryDescription,
        image: cat.image || "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
        slug: cat.slug || categoryName.toLowerCase().replace(/\s+/g, "-"),
        products: matchedProducts.slice(0, 8),
      };
    });
  }, [categories, productItems]);

  return (
    <section className="section-shell reveal">
      {(categoriesLoading || productsLoading) && !showcaseCategories.length && (
        <div className="space-y-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-72 animate-pulse rounded-[32px] border border-[color:var(--color-border)] bg-[color:var(--color-cream-50)]" />
          ))}
        </div>
      )}

      {categoriesError && <p className="mb-4 text-sm text-[color:var(--color-sale)]">Error: {categoriesError}</p>}

      <div className="space-y-8">
        {showcaseCategories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <CategoryRow category={category} reversed={index % 2 === 1} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}