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
      <div className="max-w-5xl px-5 mx-auto my-10 text-lg leading-relaxed text-gray-700">
        <p className="mb-4">
          <span className="font-semibold">Welcome to Thabioka</span>
        </p>

        <p className="mb-4">
          Rooted in the rich culinary heritage of Kerala, Thabioka was created to bring the authentic taste of Malabar to the modern table. We specialize in crafting premium, 100% organic spice powders, healthy flours, and quick-to-prepare meals that never compromise on flavor or quality.
        </p>

        <p className="mb-4">
          From our signature Instant Tapioca Biriyani to our meticulously sourced Kashmiri Chilli and Coriander powders, every product is made with care. We believe that good food should be pure and accessible, which is why our entire range is completely free of added preservatives and crafted for optimal shelf life without artificial additives.
        </p>

        <p className="mb-4">
          Whether you are looking for ready-to-cook export-quality meats or organic staples for your daily wellness ritual, Thabioka brings the finest ingredients directly to your kitchen. We proudly serve homes and export buyers worldwide, ensuring the true taste of Malabar is always within reach.
        </p>

        <p className="mb-2 font-semibold">
          At Thabioka, we blend tradition with convenience — so you can enjoy wholesome, authentic meals anywhere, anytime.
        </p>

        <p className="italic text-gray-800">
          Thabioka — Pure. Authentic. Ready for You.
        </p>
      </div>

      {/* WHY CHOOSE US */}
      <div className="py-4 text-3xl">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="grid max-w-6xl gap-6 px-5 mx-auto mb-20 md:grid-cols-3">
        <div className="flex flex-col gap-3 p-8 transition border rounded-xl hover:shadow-md">
          <b>100% Organic & Pure</b>
          <p className="text-base text-gray-600">
            Our spice powders and healthy flours are crafted from the finest organic ingredients, completely free of added preservatives.
          </p>
        </div>
        <div className="flex flex-col gap-3 p-8 transition border rounded-xl hover:shadow-md">
          <b>Authentic Malabar Taste</b>
          <p className="text-base text-gray-600">
            Every pouch is meticulously prepared to preserve the traditional, rich flavors of Kerala's culinary heritage.
          </p>
        </div>
        <div className="flex flex-col gap-3 p-8 transition border rounded-xl hover:shadow-md">
          <b>Export-Ready Convenience</b>
          <p className="text-base text-gray-600">
            From travel-friendly instant biriyani cups to high-quality resealable pouches, our products are designed for modern lifestyles.
          </p>
        </div>
      </div>

      {/* <NewsletterBox /> */}
    </div>
  );
}

export default About;
