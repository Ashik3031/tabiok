import { useMemo, useState } from "react";

export default function NewsletterSignup({
  title = "Stay close to Thabioka",
  subtitle = "Get updates on fresh arrivals, export-ready bundles and seasonal pantry specials.",
  endpoint = `${import.meta.env.VITE_BACKEND_URL || "http://localhost:5000"}/api/newsletter/subscribe`,
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  const isValidEmail = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email.trim()), [email]);

  async function onSubmit(e) {
    e.preventDefault();
    setMessage("");

    const clean = email.trim().toLowerCase();
    if (!clean) {
      setStatus("error");
      setMessage("Please enter your email.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(clean)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      setStatus("loading");
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: clean }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || "Subscription failed. Please try again.");

      setStatus("success");
      setMessage(data?.message || "Thanks! You’re subscribed.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err?.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <section className="section-shell reveal">
      <div className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-forest-900)] px-6 py-10 text-[color:var(--color-cream-50)] shadow-[var(--shadow-soft)] sm:px-8 lg:px-12 lg:py-12">
        <div className="flex flex-col items-center text-center">
          <h2 className="brand-heading text-3xl sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[color:var(--color-cream-100)]">{subtitle}</p>

          <form onSubmit={onSubmit} className="mt-8 w-full max-w-2xl" aria-label="Newsletter signup form">
            <div className="relative">
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") {
                    setStatus("idle");
                    setMessage("");
                  }
                }}
                type="email"
                name="email"
                placeholder="Email address"
                autoComplete="email"
                className="w-full rounded-full border border-white/20 bg-[color:var(--color-white)] px-5 py-4 pr-24 text-base text-[color:var(--color-forest-900)] outline-none focus:border-[color:var(--color-gold-300)]"
              />

              <button
                type="submit"
                disabled={status === "loading" || !isValidEmail}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[color:var(--color-gold-500)] px-4 py-2 text-sm font-semibold text-[color:var(--color-forest-900)] transition hover:bg-[color:var(--color-gold-300)] disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Submit newsletter subscription"
              >
                {status === "loading" ? "..." : "Join"}
              </button>
            </div>

            {message ? (
              <p className={`mt-4 text-sm ${status === "success" ? "text-[color:var(--color-gold-300)]" : status === "error" ? "text-[color:var(--color-sale)]" : "text-[color:var(--color-cream-100)]"}`}>
                {message}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
