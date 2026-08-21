import React from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

interface LayoutProps {
    children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
    const { user, logout } = useAuth();

    const { cart, cartNotification, clearCartNotification } = useCart();

    const navigate = useNavigate();

    // ==================================================
    // LOGOUT
    // ==================================================

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    // ==================================================
    // CART COUNT
    // ==================================================

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="flex min-h-screen flex-col bg-[#140F1F] text-[#F4EFE1]">

            {/* Fonts + signature tokens — shared with Header/HomePage. Move to index.css to de-duplicate. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }

                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(-10px) rotate(1deg); }
                    to { opacity: 1; transform: translateY(0) rotate(0); }
                }
            `}</style>

            {/* ==================================================
                HEADER
            ================================================== */}

            <header className="sticky top-0 z-50 border-b border-[#F4EFE1]/10 bg-[#140F1F]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

                    {/* ==================================================
                        LOGO
                    ================================================== */}

                    <Link to="/" className="font-display text-2xl font-extrabold tracking-tight text-[#F4EFE1]">
                        Magic<span className="text-[#FFB020]">Kart</span>
                    </Link>

                    {/* ==================================================
                        NAVIGATION
                    ================================================== */}

                    <nav className="flex items-center gap-3">

                        {/* HOME */}

                        <Link
                            to="/"
                            className="font-ticket rounded-lg px-3 py-2 text-xs uppercase tracking-widest text-[#F4EFE1]/55 transition hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
                        >
                            Home
                        </Link>

                        {/* STORE */}

                        <Link
                            to="/products"
                            className="font-ticket rounded-lg px-3 py-2 text-xs uppercase tracking-widest text-[#F4EFE1]/55 transition hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
                        >
                            Store
                        </Link>

                        {/* ==================================================
                            CART
                        ================================================== */}

                        <Link
                            to="/cart"
                            className="font-ticket relative rounded-lg px-3 py-2 text-xs uppercase tracking-widest text-[#F4EFE1]/55 transition hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
                        >
                            🛒 Cart

                            {/* CART COUNT — price-tag badge */}

                            {cartCount > 0 && (
                                <span className="font-ticket absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF6B5B] px-1 text-[11px] font-bold text-[#140F1F]">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* ==================================================
                            ADMIN DASHBOARD
                        ================================================== */}

                        {user?.role === "admin" && (
                            <Link
                                to="/admin"
                                className="font-display rounded-lg bg-[#FFB020] px-4 py-2 text-sm font-bold text-[#140F1F] transition hover:bg-[#FFC04D]"
                            >
                                ⚙️ Admin Dashboard
                            </Link>
                        )}

                        {/* ==================================================
                            LOGOUT
                        ================================================== */}

                        {user && (
                            <button
                                type="button"
                                onClick={handleLogout}
                                className="font-display rounded-lg border border-[#F4EFE1]/15 px-4 py-2 text-sm font-semibold text-[#F4EFE1]/70 transition hover:border-[#FF6B5B]/40 hover:bg-[#FF6B5B]/10 hover:text-[#FF6B5B]"
                            >
                                Logout
                            </button>
                        )}
                    </nav>
                </div>
            </header>

            {/* ==================================================
                CART NOTIFICATION — admission-confirmed stub
            ================================================== */}

            {cartNotification && (
                <div
                    className="fixed right-5 top-20 z-[100] w-[calc(100%-2.5rem)] max-w-sm"
                    style={{ animation: "slideIn 0.25s ease-out" }}
                >
                    <div className="ticket-stub-flat flex items-center gap-3 rounded-2xl border border-[#59E0A6]/30 bg-[#1C1530] px-4 py-4 shadow-2xl shadow-black/40">

                        {/* SUCCESS ICON */}

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#59E0A6]/15 text-xl text-[#59E0A6]">
                            ✓
                        </div>

                        {/* MESSAGE */}

                        <div className="min-w-0 flex-1">
                            <p className="font-display text-sm font-bold text-[#F4EFE1]">Cart Updated</p>
                            <p className="font-body mt-0.5 text-sm text-[#F4EFE1]/50">{cartNotification}</p>
                        </div>

                        {/* CLOSE BUTTON */}

                        <button
                            type="button"
                            onClick={clearCartNotification}
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#F4EFE1]/40 transition hover:bg-[#F4EFE1]/10 hover:text-[#F4EFE1]"
                            aria-label="Close notification"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}

            {/* ==================================================
                MAIN CONTENT
            ================================================== */}

            <main className="flex-1">{children}</main>
        </div>
    );
}

export default Layout;