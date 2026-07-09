import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

function About() {
  return (
    <div className="pb-16">
      {/* Top hero image */}
      <div className="w-full overflow-hidden border-b">
        <img
          src={assets.about_img}
          alt="About Thabioka "
          className="w-full max-h-[520px] object-cover"
        />
      </div>

      {/* Title BELOW the image */}
      <div className="pt-8 text-4xl text-center">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* Main copy */}
      <div className="max-w-4xl px-6 mx-auto my-16 text-center">
        <h2 className="brand-heading text-3xl md:text-5xl text-[color:var(--color-forest-900)] mb-8">
          Welcome to Thabioka
        </h2>
        
        <div className="flex flex-col gap-6 text-base md:text-lg leading-relaxed text-[color:var(--color-ink-600)] text-left md:text-center">
          <p>
            Rooted in the rich culinary heritage of Kerala, Thabioka was created to bring the authentic taste of Malabar to the modern table. We specialize in crafting premium, 100% organic spice powders, healthy flours, and quick-to-prepare meals that never compromise on flavor or quality.
          </p>
          <p>
            From our signature Instant Tapioca Biriyani to our meticulously sourced Kashmiri Chilli and Coriander powders, every product is made with care. We believe that good food should be pure and accessible, which is why our entire range is completely free of added preservatives and crafted for optimal shelf life without artificial additives.
          </p>
          <p>
            Whether you are looking for ready-to-cook export-quality meats or organic staples for your daily wellness ritual, Thabioka brings the finest ingredients directly to your kitchen. We proudly serve homes and export buyers worldwide, ensuring the true taste of Malabar is always within reach.
          </p>
        </div>

        <div className="mt-12 p-8 bg-[color:var(--color-cream-100)] rounded-2xl border border-[color:var(--color-border)] inline-block shadow-sm">
          <p className="text-xl md:text-2xl font-medium text-[color:var(--color-forest-900)] mb-3">
            At Thabioka, we blend tradition with convenience.
          </p>
          <p className="text-sm uppercase tracking-widest text-[color:var(--color-forest-700)]">
            Pure. Authentic. Ready for You.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="py-10 flex justify-center text-3xl">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="grid max-w-6xl gap-8 px-6 mx-auto mb-24 md:grid-cols-3">
        <div className="flex flex-col items-start text-left gap-4 p-8 transition-all duration-300 border border-[color:var(--color-border)] rounded-2xl bg-[color:var(--color-cream-50)] hover:shadow-xl hover:-translate-y-1">
          <b className="text-xl text-[color:var(--color-forest-900)]">100% Organic & Pure</b>
          <p className="text-sm md:text-base leading-relaxed text-[color:var(--color-ink-600)]">
            Our spice powders and healthy flours are crafted from the finest organic ingredients, completely free of added preservatives.
          </p>
        </div>
        <div className="flex flex-col items-start text-left gap-4 p-8 transition-all duration-300 border border-[color:var(--color-border)] rounded-2xl bg-[color:var(--color-cream-50)] hover:shadow-xl hover:-translate-y-1">
          <b className="text-xl text-[color:var(--color-forest-900)] leading-tight">Authentic Malabar Taste</b>
          <p className="text-sm md:text-base leading-relaxed text-[color:var(--color-ink-600)]">
            Every pouch is meticulously prepared to preserve the traditional, rich flavors of Kerala's culinary heritage.
          </p>
        </div>
        <div className="flex flex-col items-start text-left gap-4 p-8 transition-all duration-300 border border-[color:var(--color-border)] rounded-2xl bg-[color:var(--color-cream-50)] hover:shadow-xl hover:-translate-y-1">
          <b className="text-xl text-[color:var(--color-forest-900)] leading-tight">Export-Ready Convenience</b>
          <p className="text-sm md:text-base leading-relaxed text-[color:var(--color-ink-600)]">
            From travel-friendly instant biriyani cups to high-quality resealable pouches, our products are designed for modern lifestyles.
          </p>
        </div>
      </div>

      {/* <NewsletterBox /> */}
    </div>
  );
}

export default About;
