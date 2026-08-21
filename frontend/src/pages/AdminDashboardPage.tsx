import { useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";

import { fetchAdminProducts, type AdminProduct } from "../api/adminApi";

import { fetchAdminOrders, type AdminOrder } from "../api/adminApi";

// ==================================================
// SHARED THEME STYLES — same tokens as the rest of the app.
// Move into index.css to de-duplicate across components.
// ==================================================

const ThemeStyles = () => (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .font-ticket { font-family: 'Space Mono', monospace; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
    `}</style>
);

// ==================================================
// ORDER STATUS BADGE COLORS
// ==================================================

const orderStatusClass = (status?: string) => {
    const normalized = status?.toLowerCase();

    if (normalized === "delivered") {
        return "bg-[#59E0A6]/10 text-[#59E0A6]";
    }

    if (normalized === "cancelled") {
        return "bg-[#FF6B5B]/10 text-[#FF6B5B]";
    }

    if (normalized === "shipped") {
        return "bg-[#F4EFE1]/10 text-[#F4EFE1]/80";
    }

    if (normalized === "processing") {
        return "bg-[#FFC04D]/10 text-[#FFC04D]";
    }

    return "bg-[#FFB020]/10 text-[#FFB020]";
};

// ==================================================
// ADMIN DASHBOARD
// ==================================================

function AdminDashboardPage() {
    // ==================================================
    // PRODUCTS
    // ==================================================

    const [products, setProducts] = useState<AdminProduct[]>([]);

    // ==================================================
    // ORDERS
    // ==================================================

    const [orders, setOrders] = useState<AdminOrder[]>([]);

    // ==================================================
    // LOADING
    // ==================================================

    const [loading, setLoading] = useState(true);

    // ==================================================
    // ERROR
    // ==================================================

    const [error, setError] = useState<string | null>(null);

    // ==================================================
    // LOAD DASHBOARD
    // ==================================================

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                setLoading(true);

                setError(null);

                // ==================================
                // LOAD PRODUCTS + ORDERS
                // ==================================

                const [productData, orderData] = await Promise.all([fetchAdminProducts(), fetchAdminOrders()]);

                console.log("ADMIN PRODUCTS:", productData);

                console.log("ADMIN ORDERS:", orderData);

                setProducts(productData);

                setOrders(orderData);
            } catch (error) {
                console.error("Failed to load dashboard:", error);

                setError("Failed to load dashboard");
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    // ==================================================
    // TOTAL STOCK
    // ==================================================

    const totalStock = useMemo(() => {
        return products.reduce((total, product) => {
            return total + Number(product.stock);
        }, 0);
    }, [products]);

    // ==================================================
    // LOW STOCK
    // ==================================================

    const lowStock = useMemo(() => {
        return products.filter((product) => Number(product.stock) <= 5).length;
    }, [products]);

    // ==================================================
    // TOTAL REVENUE
    // ==================================================

    const totalRevenue = useMemo(() => {
        return orders.reduce((total, order) => {
            return total + Number(order.totalAmount);
        }, 0);
    }, [orders]);

    // ==================================================
    // PENDING ORDERS
    // ==================================================

    const pendingOrders = useMemo(() => {
        return orders.filter((order) => order.status?.toLowerCase() === "pending").length;
    }, [orders]);

    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#140F1F]">
                <ThemeStyles />

                <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#F4EFE1]/10 border-t-[#FFB020]" />

                    <p className="font-body mt-4 text-[#F4EFE1]/50">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    // ==================================================
    // MAIN
    // ==================================================

    return (
        <div className="min-h-screen bg-[#140F1F] text-[#F4EFE1]">
            <ThemeStyles />

            <div className="mx-auto max-w-7xl px-6 py-10">

                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <p className="font-ticket mb-2 text-xs uppercase tracking-[0.25em] text-[#FFB020]">MagicKart Admin</p>

                        <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#F4EFE1]">Dashboard</h1>

                        <p className="font-body mt-2 text-[#F4EFE1]/50">Manage your store from one place.</p>
                    </div>

                    <Link
                        to="/admin/products/add"
                        className="font-display rounded-xl bg-[#FFB020] px-5 py-3 text-center font-bold text-[#140F1F] transition hover:bg-[#FFC04D]"
                    >
                        + Add Product
                    </Link>
                </div>

                {/* ==================================================
                    ERROR
                ================================================== */}

                {error && (
                    <div className="font-body mb-6 rounded-xl border border-[#FF6B5B]/25 bg-[#FF6B5B]/10 p-4 text-[#FF9C90]">{error}</div>
                )}

                {/* ==================================================
                    STATS
                ================================================== */}

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Total Products" value={products.length} icon="📦" />

                    <StatCard title="Total Orders" value={orders.length} icon="🛍️" />

                    <StatCard title="Pending Orders" value={pendingOrders} icon="⏳" />

                    <StatCard title="Revenue" value={`₹${totalRevenue.toLocaleString("en-IN")}`} icon="💰" />
                </div>

                {/* ==================================================
                    SECONDARY STATS
                ================================================== */}

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <StatCard title="Total Stock" value={totalStock} icon="🛒" />

                    <StatCard title="Low Stock Products" value={lowStock} icon="⚠️" />
                </div>

                {/* ==================================================
                    RECENT ORDERS
                ================================================== */}

                <div className="mt-10 overflow-hidden rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530]">
                    <div className="flex flex-col gap-3 border-b border-dashed border-[#F4EFE1]/15 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Recent Orders</h2>

                            <p className="font-body mt-1 text-sm text-[#F4EFE1]/45">Latest orders from your customers.</p>
                        </div>

                        <span className="font-ticket text-xs uppercase tracking-wide text-[#FFB020]">{orders.length} orders</span>
                    </div>

                    <div className="divide-y divide-[#F4EFE1]/10">
                        {orders.slice(0, 10).map((order) => (
                            <div
                                key={order.id}
                                className="flex flex-col gap-4 px-6 py-5 transition hover:bg-[#F4EFE1]/[0.03] sm:flex-row sm:items-center"
                            >

                                {/* ORDER ID */}

                                <div className="w-full sm:w-28">
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/35">Order</p>

                                    <p className="font-display mt-1 font-bold text-[#F4EFE1]">#{order.id}</p>
                                </div>

                                {/* CUSTOMER */}

                                <div className="min-w-0 flex-1">
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/35">Customer</p>

                                    <p className="font-body mt-1 truncate font-semibold text-[#F4EFE1]">{order.user?.name || "Customer"}</p>

                                    <p className="font-body truncate text-sm text-[#F4EFE1]/40">{order.user?.email || "No email"}</p>
                                </div>

                                {/* ITEMS */}

                                <div>
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/35">Items</p>

                                    <p className="font-body mt-1 font-semibold text-[#F4EFE1]/75">
                                        {order.items?.reduce((total, item) => total + Number(item.quantity), 0) || 0}
                                    </p>
                                </div>

                                {/* TOTAL */}

                                <div>
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/35">Total</p>

                                    <p className="font-ticket mt-1 font-bold text-[#FFB020]">
                                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                    </p>
                                </div>

                                {/* STATUS */}

                                <div>
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/35">Status</p>

                                    <span className={`font-ticket mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${orderStatusClass(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {orders.length === 0 && (
                            <div className="px-6 py-12 text-center">
                                <div className="text-5xl">🛍️</div>

                                <p className="font-body mt-4 text-[#F4EFE1]/45">No orders yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ==================================================
                    RECENT PRODUCTS
                ================================================== */}

                <div className="mt-10 overflow-hidden rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530]">
                    <div className="flex items-center justify-between border-b border-dashed border-[#F4EFE1]/15 px-6 py-5">
                        <div>
                            <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Recent Products</h2>

                            <p className="font-body mt-1 text-sm text-[#F4EFE1]/45">Latest products in your store.</p>
                        </div>

                        <Link to="/admin/products" className="font-display text-sm font-semibold text-[#FFB020] hover:text-[#FFC04D]">
                            View All
                        </Link>
                    </div>

                    <div className="divide-y divide-[#F4EFE1]/10">
                        {products.slice(0, 5).map((product) => (
                            <div key={product.id} className="flex items-center gap-4 px-6 py-4">

                                {/* IMAGE */}

                                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-[#F4EFE1]/5">
                                    {product.image_url ? (
                                        <img
                                            src={`http://localhost:3000/images/${product.image_url}`}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                            onError={(event) => {
                                                event.currentTarget.style.display = "none";
                                            }}
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-xl">📦</div>
                                    )}
                                </div>

                                {/* INFO */}

                                <div className="min-w-0 flex-1">
                                    <h3 className="font-display truncate font-semibold text-[#F4EFE1]">{product.name}</h3>

                                    <p className="font-body text-sm text-[#F4EFE1]/45">₹{Number(product.price).toLocaleString("en-IN")}</p>
                                </div>

                                {/* STOCK */}

                                <span
                                    className={
                                        Number(product.stock) <= 5
                                            ? "font-ticket rounded-full bg-[#FF6B5B]/10 px-3 py-1 text-xs font-semibold text-[#FF6B5B]"
                                            : "font-ticket rounded-full bg-[#59E0A6]/10 px-3 py-1 text-xs font-semibold text-[#59E0A6]"
                                    }
                                >
                                    {product.stock} in stock
                                </span>
                            </div>
                        ))}

                        {products.length === 0 && (
                            <div className="font-body px-6 py-12 text-center text-[#F4EFE1]/45">No products available.</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ==================================================
// STAT CARD
// ==================================================

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: string }) {
    return (
        <div className="rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] p-6">
            <div className="mb-5 flex items-center justify-between">
                <span className="font-ticket text-xs uppercase tracking-wide text-[#F4EFE1]/45">{title}</span>

                <span className="text-xl">{icon}</span>
            </div>

            <p className="font-display text-3xl font-extrabold text-[#F4EFE1]">{value}</p>
        </div>
    );
}

export default AdminDashboardPage;