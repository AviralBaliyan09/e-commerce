import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

// =================================
// SHARED THEME STYLES — same tokens as the rest of the app.
// Move into index.css to de-duplicate across components.
// =================================

const ThemeStyles = () => (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .font-ticket { font-family: 'Space Mono', monospace; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
    `}</style>
);

const Cart = () => {
    const navigate = useNavigate();

    const { cart, removeFromCart, increaseQuantity, decreaseQuantity, totalPrice } = useCart();

    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] p-6 shadow-xl shadow-black/20">
            <ThemeStyles />

            {/* =================================
                HEADER
            ================================= */}

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="font-display text-2xl font-bold text-[#F4EFE1]">Shopping Cart</h2>

                    <p className="font-body mt-1 text-sm text-[#F4EFE1]/45">{totalItems} item(s)</p>
                </div>

                {/* Cart Count */}

                <div className="font-ticket rounded-full bg-[#FFB020]/10 px-4 py-2 font-bold text-[#FFB020]">
                    🛒 {totalItems}
                </div>
            </div>

            {/* =================================
                EMPTY CART
            ================================= */}

            {cart.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-[#F4EFE1]/15 bg-[#140F1F]/50 p-8 text-center">
                    <div className="text-4xl">🛒</div>

                    <h3 className="font-display mt-3 text-lg font-semibold text-[#F4EFE1]">Your cart is empty</h3>

                    <p className="font-body mt-1 text-sm text-[#F4EFE1]/45">Add some products to your cart.</p>

                    <button
                        type="button"
                        onClick={() => navigate("/products")}
                        className="font-display mt-5 rounded-xl bg-[#FFB020] px-6 py-3 font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95"
                    >
                        Browse Products
                    </button>
                </div>
            ) : (
                <>
                    {/* =================================
                        CART ITEMS
                    ================================= */}

                    <div className="mt-6 space-y-4">
                        {cart.map((item) => {
                            const product = item.product;

                            const stock = Number(product.stock);

                            const isStockLimitReached = Number.isFinite(stock) && stock > 0 && item.quantity >= stock;

                            const isOutOfStock = !Number.isFinite(stock) || stock <= 0;

                            return (
                                <div key={item.id} className="rounded-xl border border-[#F4EFE1]/10 bg-[#140F1F]/50 p-4">
                                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                        {/* =============================
                                            PRODUCT INFO
                                        ============================= */}

                                        <div className="min-w-0">
                                            <h3 className="font-display font-semibold text-[#F4EFE1]">{product.name}</h3>

                                            <p className="font-body mt-1 text-sm text-[#F4EFE1]/45">
                                                ₹{Number(product.price).toLocaleString("en-IN")} per item
                                            </p>

                                            {/* STOCK */}

                                            <p className={`font-ticket mt-1 text-xs uppercase tracking-wide ${isOutOfStock ? "text-[#FF6B5B]" : "text-[#F4EFE1]/35"}`}>
                                                {isOutOfStock ? "Out of stock" : `${stock} available`}
                                            </p>
                                        </div>

                                        {/* =============================
                                            QUANTITY CONTROLS
                                        ============================= */}

                                        <div className="flex items-center gap-3">

                                            {/* MINUS */}

                                            <button
                                                type="button"
                                                disabled={item.quantity <= 1}
                                                onClick={() => decreaseQuantity(product.id)}
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4EFE1]/10 text-lg font-bold text-[#F4EFE1] transition hover:bg-[#F4EFE1]/20 active:scale-95 disabled:cursor-not-allowed disabled:bg-[#F4EFE1]/5 disabled:text-[#F4EFE1]/20"
                                            >
                                                -
                                            </button>

                                            {/* QUANTITY */}

                                            <span className="font-display min-w-8 text-center text-lg font-bold text-[#F4EFE1]">
                                                {item.quantity}
                                            </span>

                                            {/* PLUS */}

                                            <button
                                                type="button"
                                                disabled={isStockLimitReached || isOutOfStock}
                                                onClick={() => {
                                                    if (isStockLimitReached || isOutOfStock) {
                                                        return;
                                                    }

                                                    increaseQuantity(product.id);
                                                }}
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFB020] text-lg font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#F4EFE1]/10 disabled:text-[#F4EFE1]/25 disabled:opacity-60"
                                                title={isStockLimitReached ? `Only ${stock} item(s) available` : "Increase quantity"}
                                            >
                                                +
                                            </button>
                                        </div>

                                        {/* =============================
                                            SUBTOTAL + REMOVE
                                        ============================= */}

                                        <div className="flex items-center gap-4">
                                            <span className="font-ticket font-bold text-[#FFB020]">
                                                ₹{(Number(product.price) * item.quantity).toLocaleString("en-IN")}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() => removeFromCart(product.id)}
                                                className="font-display rounded-lg bg-[#FF6B5B] px-3 py-2 text-sm font-semibold text-[#140F1F] transition hover:bg-[#FF8072] active:scale-95"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    {/* =============================
                                        STOCK LIMIT MESSAGE
                                    ============================= */}

                                    {isStockLimitReached && (
                                        <div className="mt-3 rounded-xl border border-[#FFB020]/25 bg-[#FFB020]/10 px-4 py-3 text-sm">
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">☕</span>
                                                <div>
                                                    <p className="font-display font-semibold text-[#FFB020]">Take a little tea break!</p>
                                                    <p className="font-body text-[#FFB020]/70">We're restocking this item</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* =================================
                        TOTAL
                    ================================= */}

                    <div className="mt-6 flex items-center justify-between border-t border-dashed border-[#F4EFE1]/15 pt-6">
                        <span className="font-display text-xl font-bold text-[#F4EFE1]">Total</span>

                        <span className="font-ticket text-2xl font-bold text-[#FFB020]">₹{totalPrice.toLocaleString("en-IN")}</span>
                    </div>

                    {/* =================================
                        CHECKOUT
                    ================================= */}

                    <button
                        type="button"
                        onClick={() => navigate("/checkout")}
                        className="font-display mt-5 w-full rounded-xl bg-[#FFB020] py-3 font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-[0.98]"
                    >
                        Proceed to Checkout
                    </button>
                </>
            )}
        </div>
    );
};

export default Cart;