import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function RazorpayCheckout({ backendUrl, amount, orderData, onSuccess }) {
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const existing = document.getElementById("razorpay-checkout-script");
    if (existing) {
      if (existing.dataset.loaded === "true") {
        setScriptLoaded(true);
      } else {
        existing.addEventListener("load", () => active && setScriptLoaded(true));
      }
      return () => {
        active = false;
      };
    }

    const script = document.createElement("script");
    script.id = "razorpay-checkout-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => {
      if (active) {
        script.dataset.loaded = "true";
        setScriptLoaded(true);
      }
    };
    script.onerror = () => {
      if (active) {
        toast.error("Razorpay could not be loaded.");
      }
    };
    document.body.appendChild(script);

    return () => {
      active = false;
    };
  }, []);

  const handlePay = async () => {
    if (!scriptLoaded) {
      toast.error("Razorpay is still loading. Please wait a moment.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `${backendUrl}/api/payment/create-order`,
        {
          products: orderData?.products || [],
          currency: "INR",
          metadata: { items: String(orderData?.products?.length || 0) },
        },
        { withCredentials: true }
      );

      const { orderId, amount: orderAmount, currency, key } = res.data;

      const options = {
        key,
        amount: orderAmount,
        currency,
        name: "Thabioka Closet",
        description: "Checkout",
        order_id: orderId,
        handler: (response) => {
          onSuccess?.({
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
          });
        },
        prefill: {
          name: orderData?.customerName || "",
          email: orderData?.email || "",
          contact: orderData?.phone || "",
        },
        theme: {
          color: "#000000",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Razorpay init failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-6">
      <button
        className="w-full bg-black px-6 py-3 text-sm font-medium text-white disabled:opacity-50"
        onClick={handlePay}
        disabled={loading || !scriptLoaded}
      >
        {loading ? "INITIALIZING RAZORPAY..." : "PAY WITH RAZORPAY"}
      </button>
      {!scriptLoaded && <p className="mt-2 text-sm text-gray-500">Loading Razorpay…</p>}
    </div>
  );
}
