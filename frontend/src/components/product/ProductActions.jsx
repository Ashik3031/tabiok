// src/components/product/ProductActions.jsx
export default function ProductActions({ onAddToCart, onBuyNow, productName , addDisabled }) {
  const msg =
    productName
      ? `Hi, I'm interested in ${productName}. I need to know about this product.`
      : `Hi, I need to know about this product.`;
  const whatsappUrl = `https://wa.me/971556055777?text=${encodeURIComponent(msg)}`;

  return (
    <div className="mb-6">
      {/* first row: Add to Cart / Buy Now */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
       <button
  disabled={addDisabled}
  className={`w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition-colors ${
    addDisabled ? "opacity-60 cursor-not-allowed" : ""
  }`}
  onClick={onAddToCart}
>
  Add to Cart
</button>


        <button
          className="w-full border border-black py-3 rounded hover:bg-gray-50 transition-colors"
          onClick={onBuyNow}
        >
          Buy Now
        </button>
      </div>

    </div>
  );
}
