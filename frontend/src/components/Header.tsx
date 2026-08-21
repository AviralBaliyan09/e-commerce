import { useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const { user, logout } = useAuth();
    const { cart } = useCart();

    // =========================
    // Current Route
    // =========================

    const isLoginPage = location.pathname === "/login";
    const isRegisterPage = location.pathname === "/register";

    // =========================
    // Cart Notification Count
    // =========================

    const cartCount = cart.reduce((total, item) => total + Number(item.quantity), 0);

    // =========================
    // Logout
    // =========================

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    // =========================
    // Navigation Button
    // =========================

    const navClass = (path: string) => {
        const active = location.pathname === path;

        return `font-ticket text-xs uppercase tracking-widest transition ${
            active ? "text-[#FFB020]" : "text-[#F4EFE1]/55 hover:text-[#F4EFE1]"
        }`;
    };

    return (
        <header className="sticky top-0 z-50 border-b border-[#F4EFE1]/10 bg-[#140F1F]/92 backdrop-blur">

            {/* Fonts — same tokens as HomePage. Move to index.css to avoid re-declaring per component. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }
            `}</style>

            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

                {/* =========================
                    LOGO
                ========================= */}

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="font-display text-2xl font-extrabold tracking-tight text-[#F4EFE1]"
                >
                    Magic<span className="text-[#FFB020]">Kart</span>
                </button>

                {/* =========================
                    DESKTOP NAVIGATION
                ========================= */}

                {user ? (
                    <nav className="hidden items-center gap-8 md:flex">
                        <button type="button" onClick={() => navigate("/")} className={navClass("/")}>
                            Home
                        </button>
                        <button type="button" onClick={() => navigate("/products")} className={navClass("/products")}>
                            Products
                        </button>
                        <button type="button" onClick={() => navigate("/orders")} className={navClass("/orders")}>
                            Orders
                        </button>
                    </nav>
                ) : (
                    <nav className="hidden items-center gap-8 md:flex">
                        <button type="button" onClick={() => navigate("/")} className={navClass("/")}>
                            Home
                        </button>
                    </nav>
                )}

                {/* =========================
                    RIGHT SIDE
                ========================= */}

                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            {/* =========================
                                USER INFO — small admit-one stub
                            ========================= */}

                            <div className="hidden rounded-lg border border-dashed border-[#F4EFE1]/20 px-3 py-1.5 text-right sm:block">
                                <p className="font-display text-sm font-semibold leading-tight text-[#F4EFE1]">{user.name}</p>
                                <p className="font-ticket text-[10px] uppercase tracking-wide text-[#F4EFE1]/40">{user.role}</p>
                            </div>

                            {/* =========================
                                ORDERS
                            ========================= */}

                            <button
                                type="button"
                                onClick={() => navigate("/orders")}
                                title="My Orders"
                                className="font-display hidden rounded-xl border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] px-4 py-2.5 text-sm font-semibold text-[#F4EFE1] transition hover:border-[#F4EFE1]/20 hover:bg-[#F4EFE1]/[0.08] sm:block"
                            >
                                📦 Orders
                            </button>

                            {/* =========================
                                CART
                            ========================= */}

                            <button
                                type="button"
                                onClick={() => navigate("/cart")}
                                title="Shopping Cart"
                                aria-label={`Shopping Cart${cartCount > 0 ? `, ${cartCount} item(s)` : ""}`}
                                className="relative rounded-xl border border-[#F4EFE1]/10 bg-[#F4EFE1]/[0.04] px-4 py-2.5 text-sm font-semibold text-[#F4EFE1] transition hover:border-[#F4EFE1]/20 hover:bg-[#F4EFE1]/[0.08] active:scale-95"
                            >
                                <span className="text-lg">🛒</span>

                                {/* =========================
                                    CART NOTIFICATION — price-tag badge
                                ========================= */}

                                {cartCount > 0 && (
                                    <span className="font-ticket absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-[#140F1F] bg-[#FF6B5B] px-1.5 text-xs font-bold text-[#140F1F] shadow-lg">
                                        {cartCount > 99 ? "99+" : cartCount}
                                    </span>
                                )}
                            </button>

                            {/* =========================
                                LOGOUT
                            ========================= */}

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="font-display rounded-xl bg-[#FF6B5B] px-4 py-2.5 text-sm font-bold text-[#140F1F] transition hover:bg-[#FF8072] active:scale-95"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        /* =========================
                           LOGGED OUT
                        ========================= */

                        <>
                            {isLoginPage ? (
                                <button
                                    type="button"
                                    onClick={() => navigate("/register")}
                                    className="font-display rounded-xl bg-[#FFB020] px-4 py-2.5 text-sm font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95"
                                >
                                    Create Account
                                </button>
                            ) : isRegisterPage ? (
                                <button
                                    type="button"
                                    onClick={() => navigate("/login")}
                                    className="font-display rounded-xl bg-[#FFB020] px-4 py-2.5 text-sm font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95"
                                >
                                    Login
                                </button>
                            ) : (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => navigate("/login")}
                                        className="font-display hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-[#F4EFE1]/60 transition hover:text-[#F4EFE1] sm:block"
                                    >
                                        Login
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => navigate("/register")}
                                        className="font-display rounded-xl bg-[#FFB020] px-4 py-2.5 text-sm font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95"
                                    >
                                        Create Account
                                    </button>
                                </>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* =========================
                MOBILE NAVIGATION
            ========================= */}

            {user && (
                <div className="flex border-t border-dashed border-[#F4EFE1]/15 px-6 py-3 md:hidden">
                    <div className="flex w-full items-center justify-center gap-8">
                        <button type="button" onClick={() => navigate("/")} className={navClass("/")}>
                            Home
                        </button>
                        <button type="button" onClick={() => navigate("/products")} className={navClass("/products")}>
                            Products
                        </button>
                        <button type="button" onClick={() => navigate("/orders")} className={navClass("/orders")}>
                            Orders
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}

export default Header;