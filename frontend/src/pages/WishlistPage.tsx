import {
    useCallback,
    useEffect,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";

import {
    addProductToCart,
} from "../api/cartApi";

import {
    fetchWishlist,
    removeFromWishlist,
    type WishlistItem,
} from "../api/wishlistApi";

import {
    useNotification,
} from "../context/NotificationContext";


// ==================================================
// WISHLIST PAGE
// ==================================================

function WishlistPage() {

    // ==================================================
    // GLOBAL NOTIFICATION
    // ==================================================

    const {
        showNotification,
    } = useNotification();


    // ==================================================
    // STATE
    // ==================================================

    const [
        wishlist,
        setWishlist,
    ] = useState<WishlistItem[]>([]);


    const [
        loading,
        setLoading,
    ] = useState(true);


    const [
        error,
        setError,
    ] = useState("");


    const [
        actionLoading,
        setActionLoading,
    ] = useState<number | null>(null);


    // ==================================================
    // IMAGE URL
    // ==================================================

    const getImageUrl = (
        image?: string | null
    ): string => {

        if (!image) {

            return "";

        }


        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {

            return image;

        }


        if (image.startsWith("/")) {

            return `http://localhost:3000${image}`;

        }


        return `http://localhost:3000/images/${image}`;

    };


    // ==================================================
    // LOAD WISHLIST
    // ==================================================

    const loadWishlist = useCallback(
        async () => {

            try {

                setLoading(true);

                setError("");


                const data =
                    await fetchWishlist();


                setWishlist(
                    data.wishlist || []
                );

            }
            catch (error: unknown) {

                console.error(
                    "Failed to load wishlist:",
                    error
                );


                const apiError =
                    error as {
                        response?: {
                            data?: {
                                message?: string;
                            };
                        };
                    };


                const message =
                    apiError.response?.data?.message ||
                    "Unable to load your wishlist.";


                setError(message);


                setWishlist([]);

            }
            finally {

                setLoading(false);

            }

        },
        []
    );


    // ==================================================
    // INITIAL LOAD
    // ==================================================

    useEffect(() => {

        loadWishlist();

    }, [
        loadWishlist,
    ]);


    // ==================================================
    // REMOVE FROM WISHLIST
    // ==================================================

    const handleRemove = async (
        productId: number
    ) => {

        try {

            setActionLoading(productId);


            await removeFromWishlist(
                productId
            );


            setWishlist(
                current =>
                    current.filter(
                        item =>
                            item.product.id !==
                            productId
                    )
            );


            // GLOBAL FLASH MESSAGE

            showNotification(
                "Removed from wishlist ❤️",
                "success"
            );

        }
        catch (error: unknown) {

            console.error(
                "Remove wishlist error:",
                error
            );


            const apiError =
                error as {
                    response?: {
                        data?: {
                            message?: string;
                        };
                    };
                };


            showNotification(
                apiError.response?.data?.message ||
                "Unable to remove item from wishlist.",
                "error"
            );

        }
        finally {

            setActionLoading(null);

        }

    };


    // ==================================================
    // ADD TO CART
    // ==================================================

    const handleAddToCart = async (
        productId: number,
        productName: string
    ) => {

        try {

            setActionLoading(productId);


            await addProductToCart(
                productId
            );


            // GLOBAL FLASH MESSAGE

            showNotification(
                `${productName} added to cart 🛒`,
                "success"
            );

        }
        catch (error: unknown) {

            console.error(
                "Add to cart error:",
                error
            );


            const apiError =
                error as {
                    response?: {
                        data?: {
                            message?: string;
                        };
                    };
                };


            showNotification(
                apiError.response?.data?.message ||
                "Unable to add item to cart.",
                "error"
            );

        }
        finally {

            setActionLoading(null);

        }

    };


    // ==================================================
    // LOADING UI
    // ==================================================

    if (loading) {

        return (

            <div className="min-h-screen bg-gray-950">

                <div className="flex min-h-[70vh] items-center justify-center">

                    <div className="text-center">

                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-pink-500" />


                        <p className="mt-4 text-gray-400">
                            Loading your wishlist...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // ERROR UI
    // ==================================================

    if (error) {

        return (

            <div className="min-h-screen bg-gray-950 px-6 py-10">

                <div className="mx-auto max-w-5xl">

                    <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">

                        <div className="text-5xl">
                            💔
                        </div>


                        <h1 className="mt-4 text-2xl font-bold text-white">
                            Unable to load wishlist
                        </h1>


                        <p className="mt-2 text-red-300">
                            {error}
                        </p>


                        <button
                            type="button"
                            onClick={loadWishlist}
                            className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500 active:scale-95"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // MAIN UI
    // ==================================================

    return (

        <div className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6">

            <div className="mx-auto max-w-6xl">


                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-widest text-pink-400">
                            Saved For Later
                        </p>


                        <h1 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">
                            My Wishlist
                        </h1>


                        <p className="mt-3 text-gray-400">
                            Products you love and want to keep an eye on.
                        </p>

                    </div>


                    {wishlist.length > 0 && (

                        <div className="w-fit rounded-2xl border border-gray-800 bg-gray-900 px-5 py-4">

                            <p className="text-xs uppercase tracking-wider text-gray-500">
                                Wishlist Items
                            </p>


                            <p className="mt-1 text-2xl font-black text-white">
                                {wishlist.length}
                            </p>

                        </div>

                    )}

                </div>


                {/* ==================================================
                    EMPTY WISHLIST
                ================================================== */}

                {wishlist.length === 0 ? (

                    <div className="rounded-3xl border border-gray-800 bg-gray-900 px-6 py-20 text-center">

                        <div className="text-7xl">
                            💖
                        </div>


                        <h2 className="mt-6 text-2xl font-bold text-white">
                            Your wishlist is empty
                        </h2>


                        <p className="mx-auto mt-2 max-w-md text-gray-400">
                            Save products you love here and come back
                            whenever you're ready to buy them.
                        </p>


                        <Link
                            to="/products"
                            className="mt-7 inline-flex rounded-xl bg-pink-600 px-6 py-3 font-semibold text-white transition hover:bg-pink-500 active:scale-95"
                        >
                            Start Shopping
                        </Link>

                    </div>

                ) : (

                    /* ==================================================
                       WISHLIST GRID
                    ================================================== */

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {wishlist.map(
                            (item) => {

                                const product =
                                    item.product;


                                const imageUrl =
                                    getImageUrl(
                                        product.image_url
                                    );


                                const isLoading =
                                    actionLoading ===
                                    product.id;


                                const outOfStock =
                                    Number(
                                        product.stock
                                    ) <= 0;


                                return (

                                    <div
                                        key={item.id}
                                        className="
                                            group
                                            overflow-hidden
                                            rounded-3xl
                                            border
                                            border-gray-800
                                            bg-gray-900
                                            transition
                                            duration-300
                                            hover:-translate-y-1
                                            hover:border-gray-700
                                            hover:shadow-2xl
                                            hover:shadow-pink-500/5
                                        "
                                    >

                                        {/* IMAGE */}

                                        <div className="relative h-64 overflow-hidden bg-gray-800">

                                            {imageUrl ? (

                                                <img
                                                    src={imageUrl}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                    loading="lazy"
                                                    onError={(
                                                        event
                                                    ) => {

                                                        event.currentTarget.style.display =
                                                            "none";

                                                    }}
                                                />

                                            ) : (

                                                <div className="flex h-full items-center justify-center">

                                                    <span className="text-6xl">
                                                        📦
                                                    </span>

                                                </div>

                                            )}


                                            {/* REMOVE BUTTON */}

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemove(
                                                        product.id
                                                    )
                                                }
                                                disabled={
                                                    isLoading
                                                }
                                                className="
                                                    absolute
                                                    right-4
                                                    top-4
                                                    flex
                                                    h-11
                                                    w-11
                                                    items-center
                                                    justify-center
                                                    rounded-full
                                                    border
                                                    border-gray-700
                                                    bg-gray-950/80
                                                    text-xl
                                                    backdrop-blur
                                                    transition
                                                    hover:border-red-500/40
                                                    hover:bg-red-500/10
                                                    disabled:cursor-not-allowed
                                                    disabled:opacity-50
                                                "
                                                title="Remove from wishlist"
                                            >

                                                {isLoading
                                                    ? "..."
                                                    : "❤️"}

                                            </button>


                                            {/* STOCK BADGE */}

                                            <div className="absolute bottom-4 left-4">

                                                {outOfStock ? (

                                                    <span className="rounded-full bg-red-500/90 px-3 py-1.5 text-xs font-bold text-white">
                                                        Out of Stock
                                                    </span>

                                                ) : (

                                                    <span className="rounded-full bg-emerald-500/90 px-3 py-1.5 text-xs font-bold text-white">
                                                        In Stock
                                                    </span>

                                                )}

                                            </div>

                                        </div>


                                        {/* CONTENT */}

                                        <div className="p-5">

                                            {/* CATEGORY */}

                                            <p className="text-xs font-semibold uppercase tracking-widest text-pink-400">
                                                {product.category}
                                            </p>


                                            {/* PRODUCT NAME */}

                                            <Link
                                                to={`/products/${product.id}`}
                                                className="mt-2 block"
                                            >

                                                <h2 className="line-clamp-2 text-lg font-bold text-white transition hover:text-pink-400">
                                                    {product.name}
                                                </h2>

                                            </Link>


                                            {/* DESCRIPTION */}

                                            <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                                                {product.description}
                                            </p>


                                            {/* PRICE */}

                                            <div className="mt-5 flex items-center justify-between">

                                                <p className="text-2xl font-black text-pink-400">

                                                    ₹
                                                    {Number(
                                                        product.price
                                                    ).toLocaleString(
                                                        "en-IN"
                                                    )}

                                                </p>


                                                <span className="text-xs text-gray-500">

                                                    {outOfStock
                                                        ? "Unavailable"
                                                        : `${product.stock} available`}

                                                </span>

                                            </div>


                                            {/* ACTIONS */}

                                            <div className="mt-5 flex gap-3">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleAddToCart(
                                                            product.id,
                                                            product.name
                                                        )
                                                    }
                                                    disabled={
                                                        outOfStock ||
                                                        isLoading
                                                    }
                                                    className="
                                                        flex-1
                                                        rounded-xl
                                                        bg-blue-600
                                                        px-4
                                                        py-3
                                                        text-sm
                                                        font-semibold
                                                        text-white
                                                        transition
                                                        hover:bg-blue-500
                                                        active:scale-[0.98]
                                                        disabled:cursor-not-allowed
                                                        disabled:bg-gray-700
                                                        disabled:text-gray-500
                                                    "
                                                >

                                                    {isLoading
                                                        ? "Please wait..."
                                                        : "🛒 Add to Cart"}

                                                </button>


                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemove(
                                                            product.id
                                                        )
                                                    }
                                                    disabled={
                                                        isLoading
                                                    }
                                                    className="
                                                        rounded-xl
                                                        border
                                                        border-gray-700
                                                        px-4
                                                        py-3
                                                        text-sm
                                                        font-semibold
                                                        text-gray-400
                                                        transition
                                                        hover:border-red-500/30
                                                        hover:bg-red-500/10
                                                        hover:text-red-400
                                                        disabled:cursor-not-allowed
                                                        disabled:opacity-50
                                                    "
                                                    title="Remove from wishlist"
                                                >

                                                    ✕

                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                );

                            }
                        )}

                    </div>

                )}

            </div>

        </div>

    );

}


export default WishlistPage;