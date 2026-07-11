import zIndex from "@mui/material/styles/zIndex";
import { useState } from "react";

// Drop your own images in and wire them up here.
// Each product needs a main bottle/pack image, plus exactly 2 floating
// accent images (ingredients, garnish, etc). Tweak top/left/right/bottom
// per product to place each accent around the bottle. `tilt` sets the
// main image's resting rotation so it doesn't stand perfectly straight.
const PRODUCTS = [
    {
        id: "tapioca-biriyani",
        name: "",
        image: "../../public/images/masala.png",
        circle: "var(--color-gold-500)",
        tilt: "-4deg",
        accents: [
            {
                src: "../../public/images/pepper.png",
                style: { top: "22%", right: "24%", width: "clamp(46px, 15vw, 140px)" },
                floatDelay: "0s",
                floatDuration: "4.5s",
            },
            {
                src: "../../public/images/taioca.png",
                style: { top: "50%", left: "24%", width: "clamp(54px, 17vw, 170px)" },
                floatDelay: "0.6s",
                floatDuration: "5.2s",
            },
        ],
    },

    {
        id: "product-2",
        name: "tapioca-biriyani",
        image: "../../public/images/chicken.png",
        circle: "var(--color-maroon-700)",
        tilt: "3deg",
        accents: [
            {
                src: "../../public/images/chickenleg.png",
                style: { top: "22%", left: "24%", width: "clamp(48px, 15vw, 145px)" },
                floatDelay: "0.2s",
                floatDuration: "4.8s",
            },
            {
                src: "../../public/images/pepper.png",
                style: { top: "48%", right: "24%", width: "clamp(51px, 16vw, 160px)" },
                floatDelay: "0.9s",
                floatDuration: "5.5s",
            },
        ],
    },

    {
        id: "product-3",
        name: "tapioca-biriyani",
        image: "../../public/images/fish.png",
        circle: "var(--color-forest-500)",
        tilt: "-3deg",
        accents: [
            {
                src: "../../public/images/fishpice.png",
                style: { top: "20%", right: "24%", width: "clamp(48px, 15vw, 145px)" },
                floatDelay: "0.1s",
                floatDuration: "4.6s",
            },
            {
                src: "../../public/images/onion.png",
                style: { top: "50%", left: "24%", width: "clamp(50px, 15.5vw, 155px)" },
                floatDelay: "0.7s",
                floatDuration: "5.1s",
            },
        ],
    },

    {
        id: "product-4",
        name: "tapioca-biriyani",
        image: "../../public/images/buffalo.png",
        circle: "var(--color-cocoa-800)",
        tilt: "4deg",
        accents: [
            {
                src: "../../public/images/beef.png",
                style: { top: "22%", left: "24%", width: "clamp(48px, 15vw, 145px)" },
                floatDelay: "0.3s",
                floatDuration: "4.9s",
            },
            {
                src: "../../public/images/garlic.png",
                style: { top: "50%", right: "24%", width: "clamp(51px, 16vw, 160px)" },
                floatDelay: "1s",
                floatDuration: "5.3s",
            },
        ],
    },
];

const BACKDROP_HEADLINE = "READY TO EAT";

const ArrowLeft = (props) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" {...props}>
        <path d="M19 12H5M5 12l6-6M5 12l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
const ArrowRight = (props) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" {...props}>
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function ProductShowcase() {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [animKey, setAnimKey] = useState(0);

    const current = PRODUCTS[index];
    const total = PRODUCTS.length;

    const go = (dir) => {
        setDirection(dir);
        setIndex((prev) => (prev + dir + total) % total);
        setAnimKey((k) => k + 1);
    };

    const goTo = (i) => {
        setDirection(i > index ? 1 : -1);
        setIndex(i);
        setAnimKey((k) => k + 1);
    };

    return (
        <section
            className="relative w-full flex flex-col items-center justify-center overflow-hidden showcase-section"
            style={{ minHeight: "clamp(440px, 90vw, 620px)", padding: "2rem 0 3rem" }}
        >
            {/* atmospheric backdrop headline */}
            <div
                aria-hidden="true"
                className="brand-heading absolute select-none pointer-events-none showcase-backdrop"
                style={{
                    top: "-2.2rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: "clamp(4rem, 14vw, 11rem)",
                    fontWeight: 800,
                    color: "var(--color-forest-900)",
                    opacity: 0.05,
                    whiteSpace: "nowrap",
                    zIndex: 0,
                }}
            >
                {BACKDROP_HEADLINE}
            </div>

            {/* top dashed frame line + label row */}
            <div
                className="relative w-full flex items-center justify-between"
                style={{
                    maxWidth: "1200px",
                    padding: "0 1.25rem",
                    borderTop: "1px dashed var(--color-border)",
                    paddingTop: "1.1rem",
                    zIndex: 2,
                }}
            >
                <span className="text-xs md:text-sm tracking-widest uppercase" style={{ color: "var(--color-ink-600)" }}>
                    Product N0.{String(index + 1).padStart(2, "0")}
                </span>
                <span
                    key={`label-${animKey}`}
                    className="brand-heading animate-fade-in text-sm md:text-base tracking-widest uppercase"
                    style={{ color: "var(--color-ink-900)", fontWeight: 700 }}
                >
                    {current.name}
                </span>
            </div>

            {/* stage: circle + accents + product image + arrows */}
            <div
                className="relative w-full flex items-center justify-between showcase-stage"
                style={{
                    maxWidth: "1200px",
                    padding: "0 0.5rem",
                    height: "clamp(320px, 82vw, 510px)",
                    zIndex: 2,
                }}
            >
                {/* prev arrow */}
                <button
                    onClick={() => go(-1)}
                    aria-label="Previous product"
                    className="flex items-center justify-center rounded-full shrink-0 showcase-arrow"
                    style={{
                        width: "clamp(36px, 9vw, 52px)",
                        height: "clamp(36px, 9vw, 52px)",
                        backgroundColor: "var(--color-cream-100)",
                        color: "var(--color-forest-900)",
                        border: "1px solid var(--color-border)",
                        boxShadow: "var(--shadow-soft)",
                        transition: "transform 220ms ease, background-color 220ms ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                    <ArrowLeft style={{ width: "clamp(16px, 4vw, 20px)", height: "clamp(16px, 4vw, 20px)" }} />
                </button>

                {/* center stage */}
                <div className="relative flex-1 flex items-center justify-center h-full" style={{ minWidth: 0 }}>
                    {/* pulsing color circle */}
                    <div
                        className="absolute rounded-full"
                        style={{
                            width: "clamp(220px, 78vw, 430px)",
                            height: "clamp(220px, 78vw, 430px)",
                            backgroundColor: current.circle,
                            transition: "background-color 480ms ease",
                            animation: "circlePulse 5.5s ease-in-out infinite",
                        }}
                    />

                    {/* accent images, float independently, tucked close to the bottle */}
                    {current.accents.map((a, i) => (
                        <img
                            key={`${animKey}-accent-${i}`}
                            src={a.src}
                            alt=""
                            aria-hidden="true"
                            className="absolute showcase-accent"
                            style={{
                                ...a.style,
                                maxWidth: "26%",
                                height: "auto",
                                animation: `showcaseIn 520ms cubic-bezier(0.16,1,0.3,1), floatY ${a.floatDuration} ease-in-out ${a.floatDelay} infinite`,
                                filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.15))",
                                zIndex: 100,
                            }}
                        />
                    ))}

                    {/* main product image: entrance slide wrapper + continuous tilt/sway on the img itself */}
                    <div
                        key={animKey}
                        className="relative"
                        style={{
                            animation: "showcaseIn 520ms cubic-bezier(0.16,1,0.3,1)",
                            zIndex: 20,
                            maxWidth: "72%",
                        }}
                    >
                        <img
                            src={current.image}
                            alt={current.name}
                            style={{
                                maxHeight: "clamp(240px, 62vw, 540px)",
                                maxWidth: "100%",
                                width: "auto",
                                transformOrigin: "bottom center",
                                animation: `mainSway 6s ease-in-out infinite`,
                                "--tilt": current.tilt,
                                filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.18))",
                            }}
                        />
                    </div>
                </div>

                {/* next arrow */}
                <button
                    onClick={() => go(1)}
                    aria-label="Next product"
                    className="flex items-center justify-center rounded-full shrink-0 showcase-arrow"
                    style={{
                        width: "clamp(36px, 9vw, 52px)",
                        height: "clamp(36px, 9vw, 52px)",
                        backgroundColor: "var(--color-cream-100)",
                        color: "var(--color-forest-900)",
                        border: "1px solid var(--color-border)",
                        boxShadow: "var(--shadow-soft)",
                        transition: "transform 220ms ease, background-color 220ms ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                >
                    <ArrowRight style={{ width: "clamp(16px, 4vw, 20px)", height: "clamp(16px, 4vw, 20px)" }} />
                </button>
            </div>

            {/* dots */}
            <div className="relative flex gap-2 mt-2 mb-8" style={{ zIndex: 2 }}>
                {PRODUCTS.map((p, i) => (
                    <button
                        key={p.id}
                        aria-label={`Go to ${p.name}`}
                        onClick={() => goTo(i)}
                        style={{
                            width: i === index ? "22px" : "8px",
                            height: "8px",
                            borderRadius: "999px",
                            backgroundColor: i === index ? "var(--color-forest-700)" : "var(--color-border)",
                            transition: "all 260ms ease",
                            border: "none",
                            cursor: "pointer",
                        }}
                    />
                ))}
            </div>

            {/* bottom dashed frame line + CTA */}
            <div
                className="relative w-full flex flex-col items-center"
                style={{
                    maxWidth: "1200px",
                    padding: "0 1.25rem 0",
                    borderTop: "1px dashed var(--color-border)",
                    zIndex: 2,
                }}
            >
                <button
                    className="brand-button mt-6"
                    style={{ padding: "0.9rem 2.5rem", fontWeight: 700, border: "none", cursor: "pointer" }}
                >
                    Shop Now
                </button>
            </div>

            <style>{`
        @keyframes showcaseIn {
          from { opacity: 0; transform: translateX(${direction > 0 ? "40px" : "-40px"}) scale(0.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes circlePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.045); }
        }
        @keyframes floatY {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes mainSway {
          0%, 100% { transform: rotate(var(--tilt)) translateY(0px); }
          50% { transform: rotate(calc(var(--tilt) * 0.4)) translateY(-8px); }
        }

        @media (max-width: 640px) {
          .showcase-backdrop { display: none; }
          .showcase-section { padding: 1.25rem 0 2rem; }
          .showcase-stage { padding: 0 0.25rem; }
          .showcase-arrow { flex-shrink: 0; }
          .showcase-accent { transform: scale(0.75); }
        }

        @media (max-width: 380px) {
          .showcase-arrow { width: 32px !important; height: 32px !important; }
          .showcase-accent { transform: scale(0.6); }
        }
      `}</style>
        </section>
    );
}