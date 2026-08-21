import { NavLink, useNavigate } from "react-router-dom";

import { type ReactNode } from "react";

import { useAuth } from "../context/AuthContext";

// ============================
// SHARED THEME STYLES — same tokens as the rest of the app.
// Move into index.css to de-duplicate across components.
// ============================

const ThemeStyles = () => (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .font-ticket { font-family: 'Space Mono', monospace; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
    `}</style>
);

interface AdminLayoutProps {
    children: ReactNode;
}

function AdminLayout({ children }: AdminLayoutProps) {
    const { user, logout } = useAuth();

    const navigate = useNavigate();

    // ============================
    // Logout
    // ============================

    const handleLogout = async () => {
        try {
            await logout();

            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    // ============================
    // Navigation Classes
    // ============================

    const navLinkClass = ({ isActive }: { isActive: boolean }) => {
        return `font-display flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
            isActive
                ? "bg-[#FFB020] text-[#140F1F] shadow-lg shadow-[#FFB020]/20"
                : "text-[#F4EFE1]/50 hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
        }`;
    };

    return (
        <div className="min-h-screen bg-[#140F1F] text-[#F4EFE1]">
            <ThemeStyles />

            {/* ============================
                Sidebar
            ============================ */}

            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-[#F4EFE1]/10 bg-[#1C1530] lg:flex lg:flex-col">

                {/* ============================
                    Logo
                ============================ */}

                <div className="border-b border-dashed border-[#F4EFE1]/15 px-6 py-6">
                    <button onClick={() => navigate("/admin")} className="text-left">
                        <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#F4EFE1]">
                            Magic<span className="text-[#FFB020]">Kart</span>
                        </h1>

                        <p className="font-ticket mt-1 text-[10px] uppercase tracking-widest text-[#F4EFE1]/40">
                            Admin Panel
                        </p>
                    </button>
                </div>

                {/* ============================
                    Navigation
                ============================ */}

                <nav className="flex-1 space-y-2 px-4 py-6">
                    <p className="font-ticket mb-3 px-4 text-[10px] font-bold uppercase tracking-widest text-[#F4EFE1]/30">
                        Management
                    </p>

                    <NavLink to="/admin" end className={navLinkClass}>
                        <span className="text-lg">▦</span>
                        Dashboard
                    </NavLink>

                    <NavLink to="/admin/products" className={navLinkClass}>
                        <span className="text-lg">📦</span>
                        Manage Products
                    </NavLink>

                    <NavLink to="/admin/users" className={navLinkClass}>
                        <span className="text-lg">👥</span>
                        Manage Users
                    </NavLink>

                    <NavLink to="/admin/orders" className={navLinkClass}>
                        <span className="text-lg">🛒</span>
                        Manage Orders
                    </NavLink>
                </nav>

                {/* ============================
                    Bottom Section
                ============================ */}

                <div className="border-t border-dashed border-[#F4EFE1]/15 p-4">

                    {/* User */}

                    <div className="mb-3 flex items-center gap-3 rounded-xl bg-[#140F1F]/60 p-3">
                        <div className="font-display flex h-10 w-10 items-center justify-center rounded-full bg-[#FFB020] font-bold text-[#140F1F]">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#F4EFE1]">{user?.name}</p>
                            <p className="font-ticket text-[10px] uppercase tracking-wide text-[#FFB020]">Administrator</p>
                        </div>
                    </div>

                    {/* Back To Store */}

                    <button
                        onClick={() => navigate("/products")}
                        className="font-display mb-2 w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#F4EFE1]/50 transition hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
                    >
                        ← Back to Store
                    </button>

                    {/* Logout */}

                    <button
                        onClick={handleLogout}
                        className="font-display w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-[#FF6B5B] transition hover:bg-[#FF6B5B]/10 hover:text-[#FF8072]"
                    >
                        ↪ Logout
                    </button>
                </div>
            </aside>

            {/* ============================
                Main Area
            ============================ */}

            <div className="lg:pl-64">

                {/* ============================
                    Top Header
                ============================ */}

                <header className="sticky top-0 z-30 border-b border-[#F4EFE1]/10 bg-[#140F1F]/90 backdrop-blur">
                    <div className="flex h-20 items-center justify-between px-6 lg:px-8">
                        <div>
                            <p className="font-ticket text-xs uppercase tracking-wide text-[#F4EFE1]/40">Admin Dashboard</p>
                            <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Welcome back, {user?.name}</h2>
                        </div>

                        <button
                            onClick={() => navigate("/products")}
                            className="font-display rounded-xl border border-[#F4EFE1]/15 bg-[#1C1530] px-4 py-2.5 text-sm font-semibold text-[#F4EFE1]/70 transition hover:border-[#FFB020]/40 hover:text-[#F4EFE1]"
                        >
                            View Store →
                        </button>
                    </div>
                </header>

                {/* ============================
                    Page Content
                ============================ */}

                <main className="p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}

export default AdminLayout;