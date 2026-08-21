import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="border-t border-[#F4EFE1]/10 bg-[#140F1F]">

            {/* Fonts + signature tokens — shared with Header/Layout/HomePage. Move to index.css to de-duplicate. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }

                .barcode-strip {
                    height: 6px;
                    background-image: repeating-linear-gradient(90deg,
                        rgba(244,239,225,0.5) 0 2px, transparent 2px 5px,
                        rgba(244,239,225,0.5) 5px 6px, transparent 6px 11px,
                        rgba(244,239,225,0.5) 11px 14px, transparent 14px 18px);
                }
            `}</style>

            {/* barcode strip — same signature texture as the category ticket stubs */}
            <div className="barcode-strip mx-auto max-w-7xl opacity-30" />

            <div className="mx-auto max-w-7xl px-6 py-10">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* =========================
                        Brand
                    ========================= */}

                    <div>
                        <Link to="/" className="inline-block">
                            <h2 className="font-display text-2xl font-extrabold text-[#F4EFE1]">
                                Magic<span className="text-[#FFB020]">Kart</span>
                            </h2>
                        </Link>

                        <p className="font-body mt-3 max-w-xs text-sm leading-6 text-[#F4EFE1]/45">
                            Your everyday shopping destination. Discover great products at
                            great prices.
                        </p>
                    </div>

                    {/* =========================
                        Shop
                    ========================= */}

                    <div>
                        <h3 className="font-ticket text-xs uppercase tracking-[0.2em] text-[#FFB020]">Shop</h3>

                        <div className="font-body mt-4 space-y-3 text-sm">
                            <Link to="/products" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                All Products
                            </Link>
                            <Link to="/products?sort=newest" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                New Arrivals
                            </Link>
                            <Link to="/products?sort=best" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                Best Sellers
                            </Link>
                        </div>
                    </div>

                    {/* =========================
                        Help
                    ========================= */}

                    <div>
                        <h3 className="font-ticket text-xs uppercase tracking-[0.2em] text-[#FFB020]">Help</h3>

                        <div className="font-body mt-4 space-y-3 text-sm">
                            <Link to="/contact" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                Contact Us
                            </Link>
                            <Link to="/shipping" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                Shipping
                            </Link>
                            <Link to="/returns" className="block text-[#F4EFE1]/50 transition hover:text-[#F4EFE1]">
                                Returns
                            </Link>
                        </div>
                    </div>

                    {/* =========================
                        Social
                    ========================= */}

                    <div>
                        <h3 className="font-ticket text-xs uppercase tracking-[0.2em] text-[#FFB020]">Follow Us</h3>

                        <div className="mt-4 flex gap-3">
                            {/* X */}
                            <a
                                href="https://x.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="X"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] text-[#F4EFE1] transition hover:border-[#FFB020]/40 hover:bg-[#FFB020]/10 hover:text-[#FFB020]"
                            >
                                <i className="fa-brands fa-x-twitter text-lg"></i>
                            </a>

                            {/* Instagram */}
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] text-[#F4EFE1] transition hover:border-[#FF6B5B]/40 hover:bg-[#FF6B5B]/10 hover:text-[#FF6B5B]"
                            >
                                <i className="fa-brands fa-instagram text-lg"></i>
                            </a>

                            {/* LinkedIn */}
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] text-[#F4EFE1] transition hover:border-[#59E0A6]/40 hover:bg-[#59E0A6]/10 hover:text-[#59E0A6]"
                            >
                                <i className="fa-brands fa-linkedin-in text-lg"></i>
                            </a>
                        </div>
                    </div>
                </div>

                {/* =========================
                    Bottom
                ========================= */}

                <div className="font-ticket mt-10 border-t border-dashed border-[#F4EFE1]/15 pt-6 text-center text-xs uppercase tracking-widest text-[#F4EFE1]/35">
                    © 2026 MagicKart. All rights reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;