import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Heart, ShoppingBag, Star } from "lucide-react";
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
        products: matchedProducts.slice(0, 4),
      };
    });
  }, [categories, productItems]);

  return (
    <section className="section-shell reveal">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[color:var(--color-forest-500)]">Shop by category</p>
          <h2 className="brand-heading mt-2 text-2xl text-[color:var(--color-forest-900)] sm:text-3xl">Curated favourites for every table.</h2>
        </div>
        <Link to="/products" className="brand-button-secondary px-4 py-2 text-sm font-semibold">
          Browse collection <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {(categoriesLoading || productsLoading) && !showcaseCategories.length && (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-56 animate-pulse rounded-[32px] border border-[color:var(--color-border)] bg-[color:var(--color-cream-50)]" />
          ))}
        </div>
      )}

      {categoriesError && <p className="mb-4 text-sm text-[color:var(--color-sale)]">Error: {categoriesError}</p>}

      <div className="space-y-5">
        {showcaseCategories.map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="overflow-hidden rounded-[32px] border border-[#E8E2D6] bg-[#F8F5EF] p-4 shadow-[0_10px_40px_rgba(0,0,0,0.06)] sm:p-6 lg:p-8"
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)]">
              <div className="relative flex flex-col justify-between rounded-[24px] border border-[#E8E2D6] bg-white/70 p-6 sm:p-7">
                <div className="absolute inset-0 overflow-hidden rounded-[24px]">
                  <p className="pointer-events-none absolute right-2 top-2 text-6xl font-black uppercase tracking-[0.2em] text-[#1D4D2E]/10">
                    {category.name}
                  </p>
                </div>
                <div className="relative z-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[color:var(--color-forest-500)]">Featured range</p>
                  <h3 className="mt-3 text-3xl font-bold leading-tight text-[color:var(--color-forest-900)] sm:text-[2.2rem]">
                    {category.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--color-ink-600)]">{category.description}</p>
                </div>
                <div className="relative z-10 mt-8 flex items-center gap-3">
                  <Link
                    to={`/c/${category.id}`}
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1D4D2E] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#163b23]"
                  >
                    View All <ArrowRight className="h-4 w-4" />
                  </Link>
                  <span className="rounded-full border border-[#E8E2D6] bg-[#F8F5EF] px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89A2B]">
                    Premium Picks
                  </span>
                </div>
              </div>

              <div className="overflow-x-auto pb-2 lg:overflow-visible">
                <div className="flex gap-4 lg:grid lg:grid-cols-2 xl:grid-cols-4">
                  {productsLoading && !category.products.length ? (
                    Array.from({ length: 3 }).map((_, productIndex) => (
                      <div key={productIndex} className="min-w-[220px] flex-1 animate-pulse rounded-[24px] border border-[#E8E2D6] bg-white p-3 lg:min-w-0">
                        <div className="h-36 rounded-[18px] bg-[color:var(--color-cream-100)]" />
                        <div className="mt-3 h-4 w-3/4 rounded bg-[color:var(--color-cream-100)]" />
                        <div className="mt-2 h-3 w-1/2 rounded bg-[color:var(--color-cream-100)]" />
                      </div>
                    ))
                  ) : (
                    category.products.map((product) => {
                      const salePrice = getSalePrice(product);
                      const originalPrice = getPrice(product);
                      const hasDiscount = salePrice > 0 && originalPrice > salePrice;

                      return (
                        <motion.article
                          key={product._id || product.id}
                          whileHover={{ y: -6, scale: 1.02, boxShadow: "0 20px 45px rgba(29,77,46,0.12)" }}
                          transition={{ type: "spring", stiffness: 220, damping: 18 }}
                          className="group min-w-[220px] flex-1 overflow-hidden rounded-[24px] border border-[#E8E2D6] bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.05)] lg:min-w-0"
                        >
                          <div className="relative overflow-hidden rounded-[18px]">
                            {hasDiscount && (
                              <span className="absolute left-3 top-3 z-10 rounded-full bg-[#C89A2B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                                Save {Math.round(((originalPrice - salePrice) / originalPrice) * 100)}%
                              </span>
                            )}
                            <img
                              src={getImageUrl(product)}
                              alt={product.name || product.title || category.name}
                              className="h-36 w-full object-cover transition duration-300 group-hover:scale-105"
                              loading="lazy"
                            />
                            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between opacity-0 transition group-hover:opacity-100">
                              <button className="rounded-full bg-white/90 p-2 text-[#1D4D2E] shadow" aria-label="Add to wishlist">
                                <Heart className="h-4 w-4" />
                              </button>
                              <button className="rounded-full bg-[#1D4D2E] p-2 text-white shadow" aria-label="Add to cart">
                                <ShoppingBag className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-3 space-y-2">
                            <div className="flex items-center gap-1 text-sm text-[#C89A2B]">
                              <Star className="h-4 w-4 fill-current" />
                              <span className="text-[#1D4D2E]">{product.rating || "4.8"}</span>
                            </div>
                            <h4 className="text-base font-semibold text-[color:var(--color-forest-900)]">{product.name || product.title || "Signature pick"}</h4>
                            <div className="flex items-center gap-2">
                              {hasDiscount ? (
                                <>
                                  <span className="text-sm text-slate-400 line-through">₹{originalPrice}</span>
                                  <span className="text-base font-semibold text-[#1D4D2E]">₹{salePrice}</span>
                                </>
                              ) : (
                                <span className="text-base font-semibold text-[#1D4D2E]">₹{originalPrice || salePrice}</span>
                              )}
                            </div>
                            <button className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-[#E8E2D6] bg-[#F8F5EF] px-3 py-2 text-sm font-semibold text-[#1D4D2E] transition hover:bg-[#1D4D2E] hover:text-white">
                              Add to Cart
                            </button>
                          </div>
                        </motion.article>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
