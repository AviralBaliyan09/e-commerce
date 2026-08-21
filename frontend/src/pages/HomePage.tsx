import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import Footer from "../components/Footer";

// ==================================================
// TYPES
// ==================================================

interface Category {
    name: string;
    description: string;
    image: string;
}

interface Feature {
    icon: string;
    title: string;
    text: string;
}

// ==================================================
// DATA
// ==================================================

const categories: Category[] = [
    { name: "Electronics", description: "Smart gadgets & devices", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1000&q=85" },
    { name: "Clothing", description: "Modern styles for everyone", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1000&q=85" },
    { name: "Watches", description: "Timeless pieces", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85" },
    { name: "Books", description: "Stories & knowledge", image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1000&q=85" },
    { name: "Shoes", description: "Step into something new", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85" },
    { name: "Beauty", description: "Care & confidence", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=85" },
    { name: "Home & Kitchen", description: "Beautiful everyday living", image: "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?auto=format&fit=crop&w=1000&q=85" },
    { name: "Sports", description: "Move. Train. Perform.", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=85" },
    { name: "Accessories", description: "Complete your look", image: "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=1000&q=85" },
    { name: "Other", description: "Something unexpected", image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1000&q=85" },
];

const features: Feature[] = [
    { icon: "⚡", title: "Lightning Fast", text: "A smooth shopping experience built for speed." },
    { icon: "🔐", title: "Secure Checkout", text: "Your account and payments stay protected." },
    { icon: "🚚", title: "Fast Delivery", text: "Get your favorite products delivered quickly." },
    { icon: "💎", title: "Curated Quality", text: "Products selected with quality in mind." },
];

// Signature palette — cycled across the ticket cards instead of one color per category
const ACCENTS = ["#FFB020", "#FF6B5B", "#59E0A6"]; // amber / coral / mint

// ==================================================
// ANIMATION VARIANTS
// ==================================================

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const ticketIn = {
    hidden: { opacity: 0, y: 26, rotate: -1 },
    visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

// ==================================================
// SMALL PIECES
// ==================================================

/** A row of marquee bulbs that light up in sequence — used to frame the hero + CTA */
function BulbRow({ count = 22 }: { count?: number }) {
    return (
        <div className="flex justify-between px-4">
            {Array.from({ length: count }).map((_, i) => (
                <span
                    key={i}
                    className="bulb h-[5px] w-[5px] rounded-full sm:h-[6px] sm:w-[6px]"
                    style={{ animationDelay: `${(i % 8) * 0.15}s` }}
                />
            ))}
        </div>
    );
}

// ==================================================
// HOME PAGE
// ==================================================

function HomePage() {
    const navigate = useNavigate();

    const openCategory = (category: string) => {
        navigate(`/products?category=${encodeURIComponent(category)}`);
    };

    return (
        <div className="min-h-screen overflow-hidden bg-[#140F1F] text-[#F4EFE1]">

            {/* Fonts + signature CSS (move into index.css if you'd rather not inline it) */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');

                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }

                .bulb {
                    background: #FFB020;
                    box-shadow: 0 0 6px 1px rgba(255,176,32,0.9);
                    animation: bulbGlow 2.4s ease-in-out infinite;
                }
                @keyframes bulbGlow {
                    0%, 100% { opacity: 0.25; transform: scale(0.85); }
                    50% { opacity: 1; transform: scale(1.1); }
                }

                .barcode {
                    background-image: repeating-linear-gradient(90deg,
                        rgba(20,15,31,0.9) 0 2px, transparent 2px 4px,
                        rgba(20,15,31,0.9) 4px 5px, transparent 5px 9px,
                        rgba(20,15,31,0.9) 9px 12px, transparent 12px 15px);
                    height: 18px;
                }

                .ticket-stub { position: relative; border-top: 2px dashed rgba(20,15,31,0.22); }
                .ticket-stub::before, .ticket-stub::after {
                    content: "";
                    position: absolute;
                    top: -11px;
                    width: 22px;
                    height: 22px;
                    border-radius: 9999px;
                    background: #140F1F;
                }
                .ticket-stub::before { left: -11px; }
                .ticket-stub::after { right: -11px; }

                @media (prefers-reduced-motion: reduce) {
                    .bulb { animation: none !important; opacity: 1; }
                }
            `}</style>

            {/* ==================================================
                AMBIENT BACKGROUND
            ================================================== */}
            <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(255,176,32,0.10),transparent_30%),radial-gradient(circle_at_88%_18%,rgba(255,107,91,0.10),transparent_30%),radial-gradient(circle_at_50%_90%,rgba(89,224,166,0.06),transparent_32%)]" />

                <motion.div
                    animate={{ x: [0, 70, 0], y: [0, 50, 0] }}
                    transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -left-40 top-24 h-[480px] w-[480px] rounded-full bg-[#FFB020]/10 blur-[130px]"
                />
                <motion.div
                    animate={{ x: [0, -60, 0], y: [0, 60, 0] }}
                    transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-40 top-[35%] h-[520px] w-[520px] rounded-full bg-[#FF6B5B]/10 blur-[140px]"
                />

                <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(rgba(244,239,225,.7)_1px,transparent_1px),linear-gradient(90deg,rgba(244,239,225,.7)_1px,transparent_1px)] [background-size:64px_64px]" />
            </div>

            <main>

                {/* ==================================================
                    HERO — framed like a marquee sign
                ================================================== */}
                <section className="border-b border-[#F4EFE1]/[0.06] px-6 pt-10">
                    <div className="mx-auto max-w-7xl rounded-[2rem] border border-[#F4EFE1]/10 bg-[#1C1530] px-3 pb-4 pt-3 sm:px-5">
                        <BulbRow />

                        <div className="grid items-center gap-14 py-10 lg:grid-cols-[1fr_0.85fr] lg:py-14">

                            {/* HERO CONTENT */}
                            <motion.div initial="hidden" animate="visible" variants={stagger}>
                                <motion.div
                                    variants={fadeUp}
                                    className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#F4EFE1]/25 bg-[#F4EFE1]/[0.04] px-4 py-1.5 font-ticket text-[11px] uppercase tracking-widest text-[#FFB020]"
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFB020]" />
                                    Admit one — open now
                                </motion.div>

                                <motion.h1
                                    variants={fadeUp}
                                    className="font-display mt-6 max-w-4xl text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-[76px]"
                                >
                                    Find.
                                    <br />
                                    <span className="bg-gradient-to-r from-[#FFB020] via-[#FF9C55] to-[#FF6B5B] bg-clip-text text-transparent">
                                        Fall in love.
                                    </span>
                                </motion.h1>

                                <motion.p variants={fadeUp} className="font-body mt-6 max-w-xl text-base leading-7 text-[#F4EFE1]/60 sm:text-lg">
                                    Discover products that fit your life, your style, and your
                                    everyday needs — beautifully organized in one place.
                                </motion.p>

                                <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
                                    <motion.button
                                        type="button"
                                        onClick={() => navigate("/products")}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                        className="font-display rounded-2xl bg-[#FFB020] px-7 py-4 font-bold text-[#140F1F] shadow-xl shadow-[#FFB020]/20"
                                    >
                                        Explore Products →
                                    </motion.button>

                                    <motion.button
                                        type="button"
                                        onClick={() => navigate("/register")}
                                        whileHover={{ scale: 1.04 }}
                                        whileTap={{ scale: 0.96 }}
                                        className="font-display rounded-2xl border border-[#F4EFE1]/15 bg-[#F4EFE1]/[0.04] px-7 py-4 font-bold text-[#F4EFE1] transition hover:border-[#F4EFE1]/30 hover:bg-[#F4EFE1]/[0.08]"
                                    >
                                        Join MagicKart
                                    </motion.button>
                                </motion.div>

                                <motion.div variants={fadeUp} className="mt-11 flex flex-wrap items-center gap-7 font-ticket">
                                    <div>
                                        <p className="text-2xl font-bold text-[#F4EFE1]">10K+</p>
                                        <p className="mt-1 text-[11px] uppercase tracking-wide text-[#F4EFE1]/40">Products</p>
                                    </div>
                                    <div className="h-9 w-px bg-[#F4EFE1]/10" />
                                    <div>
                                        <p className="text-2xl font-bold text-[#F4EFE1]">5K+</p>
                                        <p className="mt-1 text-[11px] uppercase tracking-wide text-[#F4EFE1]/40">Happy customers</p>
                                    </div>
                                    <div className="h-9 w-px bg-[#F4EFE1]/10" />
                                    <div>
                                        <p className="text-2xl font-bold text-[#F4EFE1]">4.9 <span className="text-[#FFB020]">★</span></p>
                                        <p className="mt-1 text-[11px] uppercase tracking-wide text-[#F4EFE1]/40">Average rating</p>
                                    </div>
                                </motion.div>
                            </motion.div>

                            {/* HERO VISUAL — ticket window */}
                            <motion.div
                                initial={{ opacity: 0, x: 60, rotate: 2 }}
                                animate={{ opacity: 1, x: 0, rotate: 0 }}
                                transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
                                className="relative mx-auto w-full max-w-xl"
                            >
                                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-r from-[#FFB020]/15 via-[#FF9C55]/10 to-[#FF6B5B]/15 blur-3xl" />

                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="relative overflow-hidden rounded-[1.8rem] border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] p-2 shadow-2xl shadow-black/40"
                                >
                                    <div className="relative overflow-hidden rounded-[1.4rem]">
                                        <img
                                            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=90"
                                            alt="MagicKart shopping"
                                            className="h-[420px] w-full object-cover sm:h-[540px]"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#140F1F] via-black/15 to-transparent" />

                                        {/* price-tag corner */}
                                        <div className="absolute right-4 top-4 flex -rotate-6 items-center gap-1 rounded-full bg-[#FF6B5B] px-3 py-1.5 font-ticket text-[11px] font-bold text-[#140F1F] shadow-lg">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#140F1F]/70" />
                                            MAGIC FINDS
                                        </div>

                                        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-[#F4EFE1]/10 bg-[#140F1F]/60 p-5 backdrop-blur-xl">
                                            <p className="font-ticket text-[11px] uppercase tracking-[0.2em] text-[#FFB020]">Curated for you</p>
                                            <p className="font-display mt-2 text-xl font-bold">Find something worth loving.</p>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div
                                    animate={{ y: [0, -8, 0] }}
                                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute -bottom-6 -left-4 rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] p-4 shadow-2xl"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#59E0A6]/10 text-xl text-[#59E0A6]">✓</div>
                                        <div>
                                            <p className="text-sm font-bold">Secure Shopping</p>
                                            <p className="mt-0.5 text-xs text-[#F4EFE1]/40">Shop with confidence</p>
                                        </div>
                                    </div>
                                </motion.div>
                            </motion.div>
                        </div>

                        <BulbRow />
                    </div>
                </section>

                {/* ==================================================
                    FEATURE STRIP
                ================================================== */}
                <section className="border-b border-[#F4EFE1]/[0.06]">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        variants={stagger}
                        className="mx-auto grid max-w-7xl gap-4 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        {features.map((feature) => (
                            <motion.div
                                key={feature.title}
                                variants={fadeUp}
                                className="group rounded-2xl border border-[#F4EFE1]/[0.07] bg-[#F4EFE1]/[0.025] p-5 transition hover:border-[#FFB020]/25 hover:bg-[#F4EFE1]/[0.045]"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFB020]/10 text-xl transition group-hover:scale-110">
                                        {feature.icon}
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold">{feature.title}</h3>
                                        <p className="font-body mt-1 text-xs leading-5 text-[#F4EFE1]/50">{feature.text}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* ==================================================
                    CATEGORIES — signature ticket-stub cards
                ================================================== */}
                <section className="mx-auto max-w-7xl px-6 py-24">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={stagger}
                        className="mb-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                    >
                        <div>
                            <motion.p variants={fadeUp} className="font-ticket text-xs uppercase tracking-[0.3em] text-[#FFB020]">
                                Pick a stall
                            </motion.p>
                            <motion.h2 variants={fadeUp} className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                                What are you <span className="text-[#F4EFE1]/40">into?</span>
                            </motion.h2>
                            <motion.p variants={fadeUp} className="font-body mt-4 max-w-xl text-[#F4EFE1]/50">
                                Every ticket below is a doorway into a different corner of the market.
                            </motion.p>
                        </div>

                        <motion.button
                            variants={fadeUp}
                            type="button"
                            onClick={() => navigate("/products")}
                            whileHover={{ x: 5 }}
                            className="font-display text-sm font-bold text-[#FFB020] transition hover:text-[#FFC04D]"
                        >
                            View all products →
                        </motion.button>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.06 }}
                        variants={stagger}
                        className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
                    >
                        {categories.map((category, i) => {
                            const accent = ACCENTS[i % ACCENTS.length];
                            return (
                                <motion.button
                                    key={category.name}
                                    variants={ticketIn}
                                    type="button"
                                    onClick={() => openCategory(category.name)}
                                    whileHover={{ y: -6, rotate: 0 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="group text-left"
                                >
                                    <div className="overflow-hidden rounded-t-[1.2rem] border border-b-0 border-[#F4EFE1]/10">
                                        <div className="relative h-40 overflow-hidden">
                                            <img
                                                src={category.image}
                                                alt={category.name}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1530] via-transparent to-transparent" />
                                            {/* price-tag corner clip */}
                                            <div
                                                className="absolute right-0 top-0 flex h-9 w-9 items-start justify-end p-1.5 font-ticket text-[9px] font-bold text-[#140F1F]"
                                                style={{ background: `linear-gradient(135deg, transparent 50%, ${accent} 50%)` }}
                                            >
                                                <span className="mt-1">{String(i + 1).padStart(2, "0")}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="ticket-stub rounded-b-[1.2rem] border border-t-0 border-[#F4EFE1]/10 bg-[#F4EFE1] px-4 pb-4 pt-5 text-[#140F1F]">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <h3 className="font-display text-base font-extrabold leading-tight">{category.name}</h3>
                                                <p className="font-body mt-1 text-xs text-[#140F1F]/60">{category.description}</p>
                                            </div>
                                            <span
                                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-[#140F1F] transition duration-300 group-hover:-rotate-45"
                                                style={{ background: accent }}
                                            >
                                                ↗
                                            </span>
                                        </div>
                                        <div className="barcode mt-4 opacity-40" />
                                    </div>
                                </motion.button>
                            );
                        })}
                    </motion.div>
                </section>

                {/* ==================================================
                    BIG STATEMENT
                ================================================== */}
                <section className="border-y border-[#F4EFE1]/[0.06] bg-[#1C1530]/40">
                    <div className="mx-auto max-w-7xl px-6 py-24 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8 }}
                        >
                            <p className="font-ticket text-xs uppercase tracking-[0.3em] text-[#FFB020]">More than shopping</p>
                            <h2 className="font-display mx-auto mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
                                Good products.
                                <br />
                                <span className="bg-gradient-to-r from-[#59E0A6] via-[#F4EFE1] to-[#59E0A6] bg-clip-text text-transparent">
                                    Better shopping.
                                </span>
                            </h2>
                            <p className="font-body mx-auto mt-6 max-w-2xl text-base leading-7 text-[#F4EFE1]/50">
                                MagicKart brings everything together so finding something you
                                love feels effortless.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* ==================================================
                    CTA — big admission ticket
                ================================================== */}
                <section className="mx-auto max-w-7xl px-6 py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="relative overflow-hidden rounded-[2rem] border border-[#FFB020]/25 bg-gradient-to-br from-[#FFB020]/15 via-[#1C1530] to-[#FF6B5B]/10 px-3 pb-6 pt-3 sm:px-5"
                    >
                        <BulbRow />

                        <div className="relative z-10 px-4 py-10 text-center sm:py-14">
                            <p className="font-ticket text-xs uppercase tracking-[0.3em] text-[#FFB020]">Your next find</p>
                            <h2 className="font-display mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">
                                Something you'll love
                                <br />
                                <span className="text-[#FF9C55]">is waiting.</span>
                            </h2>
                            <p className="font-body mx-auto mt-5 max-w-xl leading-7 text-[#F4EFE1]/55">
                                Create your MagicKart account and start discovering products made for you.
                            </p>

                            <motion.button
                                type="button"
                                onClick={() => navigate("/register")}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.96 }}
                                className="font-display mt-8 rounded-2xl bg-[#F4EFE1] px-8 py-4 font-extrabold text-[#140F1F] shadow-2xl shadow-black/30 transition hover:bg-white"
                            >
                                Create Your Account →
                            </motion.button>
                        </div>

                        <BulbRow />
                    </motion.div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default HomePage;