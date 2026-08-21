import { useEffect, useState } from "react";

import type { Product } from "../api/productApi";

import { useCart } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

import { addToWishlist, checkWishlist, removeFromWishlist } from "../api/wishlistApi";

import { useNotification } from "../context/NotificationContext";

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const { cart, addToCart } = useCart();

    const navigate = useNavigate();

    const { showNotification } = useNotification();

    // ==========================================
    // CART ITEM
    // ==========================================

    const cartItem = cart.find((item) => item.product.id === product.id);

    const cartQuantity = cartItem?.quantity ?? 0;

    const stock = Number(product.stock);

    // ==========================================
    // STOCK CHECK
    // ==========================================

    const maxStockReached = stock <= 0 || cartQuantity >= stock;

    // ==========================================
    // WISHLIST STATE
    // ==========================================

    const [inWishlist, setInWishlist] = useState(false);

    const [wishlistLoading, setWishlistLoading] = useState(false);

    // ==========================================
    // CHECK WISHLIST STATUS
    // ==========================================

    useEffect(() => {
        const checkStatus = async () => {
            try {
                const status = await checkWishlist(product.id);
                setInWishlist(status);
            } catch (error) {
                console.error("Wishlist check failed:", error);
            }
        };

        checkStatus();
    }, [product.id]);

    // ==========================================
    // WISHLIST TOGGLE
    // ==========================================

    const handleWishlist = async () => {
        if (wishlistLoading) {
            return;
        }

        try {
            setWishlistLoading(true);

            // ======================================
            // REMOVE FROM WISHLIST
            // ======================================

            if (inWishlist) {
                await removeFromWishlist(product.id);

                setInWishlist(false);

                showNotification(`${product.name} removed from wishlist`, "info");
            }

            // ======================================
            // ADD TO WISHLIST
            // ======================================

            else {
                await addToWishlist(product.id);

                setInWishlist(true);

                showNotification(`${product.name} added to wishlist ❤️`, "success");
            }
        } catch (error) {
            console.error("Wishlist update failed:", error);

            showNotification("Unable to update wishlist. Please try again.", "error");
        } finally {
            setWishlistLoading(false);
        }
    };

    // ==========================================
    // ADD TO CART
    // ==========================================

    const handleAddToCart = async () => {
        if (maxStockReached) {
            return;
        }

        try {
            await addToCart(product);

            showNotification(`${product.name} added to cart 🛒`, "success");
        } catch (error) {
            console.error("Add to cart failed:", error);

            showNotification("Unable to add product to cart.", "error");
        }
    };

    // ==========================================
    // BUTTON TEXT
    // ==========================================

    const addToCartText = stock <= 0 ? "Out of Stock" : maxStockReached ? "Maximum Stock Added" : "Add to Cart";

    // ==========================================
    // UI
    // ==========================================

    return (
        <div className="group overflow-hidden rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] shadow-lg shadow-black/20">

            {/* Fonts + signature tokens — shared across the app. Move to index.css to de-duplicate. */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
                .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
                .font-ticket { font-family: 'Space Mono', monospace; }
                .font-body { font-family: 'Inter', system-ui, sans-serif; }

                .pc-stub { position: relative; border-top: 2px dashed rgba(244,239,225,0.15); }
                .pc-stub::before, .pc-stub::after {
                    content: "";
                    position: absolute;
                    top: -11px;
                    width: 22px;
                    height: 22px;
                    border-radius: 9999px;
                    background: #140F1F;
                }
                .pc-stub::before { left: -11px; }
                .pc-stub::after { right: -11px; }
            `}</style>

            {/* =================================
                IMAGE
            ================================= */}

            <div className="relative h-52 bg-[#F4EFE1]/5">
                {product.image_url ? (
                    <img
                        src={
                            product.image_url.startsWith("http://") || product.image_url.startsWith("https://")
                                ? product.image_url
                                : `http://localhost:3000/images/${product.image_url}`
                        }
                        alt={product.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center font-ticket text-sm text-[#F4EFE1]/30">
                        No Image
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1530]/60 via-transparent to-transparent" />

                {/* =================================
                    WISHLIST BUTTON
                ================================= */}

                <button
                    type="button"
                    onClick={handleWishlist}
                    disabled={wishlistLoading}
                    aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                    className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full shadow-lg backdrop-blur transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-60 ${
                        inWishlist
                            ? "bg-[#FF6B5B] text-[#140F1F]"
                            : "bg-[#140F1F]/70 text-[#F4EFE1] hover:bg-[#140F1F]/90 hover:text-[#FF6B5B]"
                    }`}
                >
                    {wishlistLoading ? (
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#F4EFE1]/40 border-t-transparent" />
                    ) : (
                        <span className="text-xl">{inWishlist ? "♥" : "♡"}</span>
                    )}
                </button>
            </div>

            {/* =================================
                DETAILS — ticket stub
            ================================= */}

            <div className="pc-stub p-5">

                {/* PRODUCT NAME */}

                <button
                    type="button"
                    onClick={() => navigate(`/products/${product.id}`)}
                    className="font-display text-left text-xl font-bold text-[#F4EFE1] transition hover:text-[#FFB020]"
                >
                    {product.name}
                </button>

                {/* DESCRIPTION */}

                <p className="font-body mt-2 line-clamp-2 text-sm text-[#F4EFE1]/50">{product.description}</p>

                {/* =================================
                    PRICE + STOCK
                ================================= */}

                <div className="mt-4 flex items-center justify-between">
                    <span className="font-ticket text-2xl font-bold text-[#FFB020]">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                    </span>

                    <span className={`font-ticket text-xs uppercase tracking-wide ${stock > 0 ? "text-[#59E0A6]" : "text-[#FF6B5B]"}`}>
                        {stock > 0 ? `Stock: ${stock}` : "Out of stock"}
                    </span>
                </div>

                {/* =================================
                    CART STATUS
                ================================= */}

                {cartQuantity > 0 && stock > 0 && (
                    <p className="font-body mt-3 text-sm text-[#F4EFE1]/40">
                        Already in cart: <span className="font-semibold text-[#F4EFE1]/70">{cartQuantity}</span>
                        {" / "}
                        <span className="font-semibold text-[#F4EFE1]/70">{stock}</span>
                    </p>
                )}

                {/* =================================
                    ADD TO CART
                ================================= */}

                <button
                    type="button"
                    disabled={maxStockReached}
                    onClick={handleAddToCart}
                    className={`font-display mt-5 w-full rounded-xl py-3 font-bold transition active:scale-95 ${
                        maxStockReached
                            ? "cursor-not-allowed bg-[#F4EFE1]/10 text-[#F4EFE1]/30"
                            : "bg-[#FFB020] text-[#140F1F] hover:bg-[#FFC04D]"
                    }`}
                >
                    {addToCartText}
                </button>
            </div>
        </div>
    );
};

export default ProductCard;