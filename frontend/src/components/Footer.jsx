import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  const brand = {
    name: "Thabioka Trading LLP",
    instagram: "https://www.instagram.com/",
    logoSrc: "/logo.png",
  };

  const links = [
    { label: "Shop", to: "/products" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
    { label: "Delivery & Returns", to: "/delivery-returns" },
    { label: "Privacy Policy", to: "/privacy-policy" },
  ];

  return (
    <footer className="bg-[color:var(--color-forest-900)] text-[color:var(--color-cream-50)]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src={brand.logoSrc} alt={brand.name} className="h-14 w-auto object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <div>
                <p className="brand-heading text-xl">{brand.name}</p>
                <p className="text-sm text-[color:var(--color-cream-100)]">Authentic Malabar food exports</p>
              </div>
            </div>
            <p className="max-w-md text-sm text-[color:var(--color-cream-100)]">
              Preservative-free instant biriyani, ready-to-cook meats and Kerala spice powders crafted for homes and export buyers.
            </p>
            <div className="flex gap-3">
              <a href={brand.instagram} target="_blank" rel="noreferrer" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[color:var(--color-cream-50)] transition hover:bg-white/10" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--color-gold-300)]">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-[color:var(--color-cream-100)]">
              {links.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} onClick={scrollTop} className="transition hover:text-[color:var(--color-cream-50)]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--color-gold-300)]">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-[color:var(--color-cream-100)]">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 7510260457</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> thabiokatrading@gmail.com</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Manjeri, Malappuram, Kerala</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-[color:var(--color-cream-100)]">
          © {new Date().getFullYear()} Thabioka Trading LLP. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
