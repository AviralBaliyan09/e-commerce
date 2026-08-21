import { useEffect, useState } from "react";

import { Link, useParams } from "react-router-dom";

import { fetchOrderById, type Order } from "../api/orderApi";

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
// IMAGE URL HELPER
// ==================================================

const getImageUrl = (image?: string | null): string => {
    if (!image) {
        return "";
    }

    const cleanImage = image.trim();

    if (!cleanImage) {
        return "";
    }

    // Already full URL
    if (cleanImage.startsWith("http://") || cleanImage.startsWith("https://")) {
        return cleanImage;
    }

    // Already starts with /images
    if (cleanImage.startsWith("/images/")) {
        return `http://localhost:3000${cleanImage}`;
    }

    // Starts with images/
    if (cleanImage.startsWith("images/")) {
        return `http://localhost:3000/${cleanImage}`;
    }

    // Old database value:
    // 1787205800303-130055941.jpg

    return `http://localhost:3000/images/${cleanImage}`;
};

// ==================================================
// STATUS BADGE COLORS
// ==================================================

const statusBadgeClass = (status?: string) => {
    const normalized = status?.toLowerCase();

    if (normalized === "delivered") {
        return "bg-[#59E0A6]/10 text-[#59E0A6]";
    }

    if (normalized === "cancelled") {
        return "bg-[#FF6B5B]/10 text-[#FF6B5B]";
    }

    return "bg-[#FFB020]/10 text-[#FFB020]";
};

// ==================================================
// ORDER DETAILS PAGE
// ==================================================

function OrderDetailsPage() {
    const { id } = useParams();

    const [order, setOrder] = useState<Order | null>(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // ==================================================
    // LOAD ORDER
    // ==================================================

    useEffect(() => {
        const loadOrder = async () => {
            if (!id) {
                setError("Invalid order ID.");

                setLoading(false);

                return;
            }

            const orderId = Number(id);

            if (Number.isNaN(orderId)) {
                setError("Invalid order ID.");

                setLoading(false);

                return;
            }

            try {
                setLoading(true);

                setError("");

                const data = await fetchOrderById(orderId);

                console.log("ORDER DETAILS:", data);

                setOrder(data);
            } catch (error: unknown) {
                console.error("Failed to load order:", error);

                const apiError = error as {
                    response?: {
                        data?: {
                            message?: string;
                        };
                    };
                };

                setError(apiError.response?.data?.message || "Unable to load order.");
            } finally {
                setLoading(false);
            }
        };

        loadOrder();
    }, [id]);

    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {
        return (
            <div className="min-h-screen bg-[#140F1F]">
                <ThemeStyles />

                <div className="flex min-h-[70vh] items-center justify-center">
                    <div className="text-center">
                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#F4EFE1]/10 border-t-[#FFB020]" />

                        <p className="font-body mt-4 text-[#F4EFE1]/50">Loading order...</p>
                    </div>
                </div>
            </div>
        );
    }

    // ==================================================
    // ERROR
    // ==================================================

    if (error || !order) {
        return (
            <div className="min-h-screen bg-[#140F1F] px-6 py-10">
                <ThemeStyles />

                <div className="mx-auto max-w-4xl">
                    <div className="rounded-3xl border border-[#FF6B5B]/25 bg-[#FF6B5B]/10 p-8 text-center">
                        <div className="text-5xl">📦</div>

                        <h1 className="font-display mt-4 text-2xl font-bold text-[#F4EFE1]">Order not found</h1>

                        <p className="font-body mt-2 text-[#FF9C90]">{error || "This order could not be found."}</p>

                        <Link
                            to="/orders"
                            className="font-display mt-6 inline-block rounded-xl bg-[#FFB020] px-6 py-3 font-bold text-[#140F1F] transition hover:bg-[#FFC04D]"
                        >
                            Back to Orders
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // ==================================================
    // MAIN
    // ==================================================

    return (
        <div className="min-h-screen bg-[#140F1F] px-4 py-10 text-[#F4EFE1] sm:px-6">
            <ThemeStyles />

            <div className="mx-auto max-w-6xl">

                {/* HEADER */}

                <div className="mb-8">
                    <Link to="/orders" className="font-body text-sm font-medium text-[#FFB020] hover:text-[#FFC04D]">
                        ← Back to Orders
                    </Link>

                    <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="font-ticket text-xs uppercase tracking-[0.25em] text-[#FFB020]">Order Details</p>

                            <h1 className="font-display mt-2 text-4xl font-extrabold tracking-tight text-[#F4EFE1]">
                                Order #{order.id}
                            </h1>
                        </div>

                        <span className={`font-ticket w-fit rounded-full px-4 py-2 text-xs uppercase tracking-wide ${statusBadgeClass(order.status)}`}>
                            {order.status}
                        </span>
                    </div>
                </div>

                {/* CONTENT */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {/* LEFT */}

                    <div className="space-y-6 lg:col-span-2">

                        {/* ORDER ITEMS */}

                        <div className="rounded-3xl border border-[#F4EFE1]/10 bg-[#1C1530] p-6">
                            <div className="flex items-center justify-between">
                                <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Ordered Items</h2>

                                <span className="font-ticket text-xs uppercase tracking-wide text-[#F4EFE1]/40">
                                    {order.items?.length || 0} {order.items?.length === 1 ? "item" : "items"}
                                </span>
                            </div>

                            <div className="mt-6 space-y-4">
                                {order.items?.map((item) => {
                                    const product = item.product;

                                    // ======================================
                                    // IMAGE
                                    // ======================================

                                    const imageUrl = getImageUrl(product?.image_url);

                                    const productName = item.productName || product?.name || "Product";

                                    const price = Number(item.price);

                                    const subtotal = price * item.quantity;

                                    console.log("ORDER IMAGE:", {
                                        productName,
                                        databaseImage: product?.image_url,
                                        finalImage: imageUrl,
                                    });

                                    return (
                                        <div
                                            key={item.id}
                                            className="ticket-row flex gap-4 rounded-2xl border border-[#F4EFE1]/10 bg-[#140F1F]/50 p-4"
                                        >

                                            {/* IMAGE */}

                                            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F4EFE1]/5">
                                                {imageUrl ? (
                                                    <img
                                                        src={imageUrl}
                                                        alt={productName}
                                                        className="block h-full w-full object-cover"
                                                        loading="lazy"
                                                        onLoad={() => {
                                                            console.log("IMAGE LOADED:", imageUrl);
                                                        }}
                                                        onError={(event) => {
                                                            console.error("ORDER IMAGE FAILED:", imageUrl);

                                                            event.currentTarget.style.display = "none";

                                                            const parent = event.currentTarget.parentElement;

                                                            if (parent) {
                                                                parent.innerHTML = `
                                                                    <div class="flex h-full w-full items-center justify-center text-3xl">
                                                                        📦
                                                                    </div>
                                                                `;
                                                            }
                                                        }}
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center">
                                                        <span className="text-3xl">📦</span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* PRODUCT */}

                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-display truncate text-base font-bold text-[#F4EFE1]">{productName}</h3>

                                                {product?.category && (
                                                    <p className="font-ticket mt-1 text-[10px] uppercase tracking-wider text-[#F4EFE1]/40">
                                                        {product.category}
                                                    </p>
                                                )}

                                                <p className="font-body mt-3 text-sm text-[#F4EFE1]/45">
                                                    ₹{price.toLocaleString("en-IN")} × {item.quantity}
                                                </p>
                                            </div>

                                            {/* SUBTOTAL */}

                                            <div className="shrink-0 text-right">
                                                <p className="font-ticket text-[10px] uppercase tracking-wide text-[#F4EFE1]/35">Subtotal</p>

                                                <p className="font-ticket mt-1 text-lg font-bold text-[#FFB020]">
                                                    ₹{subtotal.toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* SHIPPING */}

                        <div className="rounded-3xl border border-[#F4EFE1]/10 bg-[#1C1530] p-6">
                            <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Shipping Address</h2>

                            <div className="mt-4 flex gap-4 rounded-2xl bg-[#140F1F]/50 p-5">
                                <div className="text-2xl">📍</div>

                                <p className="font-body whitespace-pre-line leading-7 text-[#F4EFE1]/65">{order.shippingAddress}</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT */}

                    <div>
                        <div className="ticket-stub sticky top-24 rounded-3xl border border-[#F4EFE1]/10 bg-[#1C1530] p-6">
                            <h2 className="font-display text-xl font-bold text-[#F4EFE1]">Order Summary</h2>

                            <div className="font-body mt-6 space-y-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-[#F4EFE1]/40">Order ID</span>
                                    <span className="font-semibold text-[#F4EFE1]/75">#{order.id}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-[#F4EFE1]/40">Date</span>
                                    <span className="text-[#F4EFE1]/75">
                                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-[#F4EFE1]/40">Status</span>
                                    <span className="font-semibold text-[#FFB020]">{order.status}</span>
                                </div>

                                {order.paymentStatus && (
                                    <div className="flex justify-between">
                                        <span className="text-[#F4EFE1]/40">Payment</span>
                                        <span className="font-semibold text-[#FFC04D]">{order.paymentStatus}</span>
                                    </div>
                                )}
                            </div>

                            <div className="my-6 border-t border-dashed border-[#F4EFE1]/15" />

                            <div className="flex items-center justify-between">
                                <span className="font-display text-lg font-bold text-[#F4EFE1]">Total</span>

                                <span className="font-ticket text-2xl font-bold text-[#FFB020]">
                                    ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                                </span>
                            </div>

                            <div className="mt-6 rounded-2xl border border-[#FFB020]/25 bg-[#FFB020]/10 p-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">💳</span>

                                    <div>
                                        <p className="font-display text-sm font-semibold text-[#FFB020]">Payment</p>
                                        <p className="font-body mt-1 text-xs text-[#FFB020]/70">
                                            Payment integration will be added next.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 space-y-3">
                                <Link
                                    to="/products"
                                    className="font-display block w-full rounded-xl bg-[#FFB020] py-3 text-center font-bold text-[#140F1F] transition hover:bg-[#FFC04D]"
                                >
                                    Continue Shopping
                                </Link>

                                <Link
                                    to="/orders"
                                    className="font-display block w-full rounded-xl border border-[#F4EFE1]/15 py-3 text-center font-semibold text-[#F4EFE1]/70 transition hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1]"
                                >
                                    View All Orders
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default OrderDetailsPage;