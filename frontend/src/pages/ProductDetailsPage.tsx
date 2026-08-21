import {
    useEffect,
    useState,
} from "react";

import {
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    fetchProductById,
    type Product,
} from "../api/productApi";

import { useCart } from "../context/CartContext";



function ProductDetailsPage() {

    // ==========================================
    // Router
    // ==========================================

    const { id } = useParams();

    const navigate = useNavigate();


    // ==========================================
    // Cart
    // ==========================================

    const { addToCart } = useCart();


    // ==========================================
    // Product State
    // ==========================================

    const [product, setProduct] =
        useState<Product | null>(null);


    // ==========================================
    // Loading
    // ==========================================

    const [loading, setLoading] =
        useState(true);


    // ==========================================
    // Error
    // ==========================================

    const [error, setError] =
        useState<string | null>(null);


    // ==========================================
    // Fetch Product
    // ==========================================

    useEffect(() => {

        const getProduct = async () => {

            try {

                setLoading(true);

                setError(null);


                const productId =
                    Number(id);


                if (
                    !id ||
                    Number.isNaN(productId)
                ) {

                    setError(
                        "Invalid product ID"
                    );

                    return;

                }


                const data =
                    await fetchProductById(
                        productId
                    );


                setProduct(data);

            } catch (error) {

                console.error(
                    "Failed to fetch product:",
                    error
                );

                setError(
                    "Unable to load this product."
                );

            } finally {

                setLoading(false);

            }

        };


        getProduct();

    }, [id]);


    // ==========================================
    // Loading UI
    // ==========================================

    if (loading) {

        return (

            <div className="min-h-screen bg-gray-950">


                <div className="flex min-h-[80vh] items-center justify-center">

                    <div className="text-center">

                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500" />

                        <p className="mt-5 text-lg text-gray-400">
                            Loading product...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    // ==========================================
    // Error / Not Found
    // ==========================================

    if (error || !product) {

        return (

            <div className="min-h-screen bg-gray-950">



                <div className="flex min-h-[80vh] items-center justify-center px-6">

                    <div className="w-full max-w-md rounded-3xl border border-gray-800 bg-gray-900 p-10 text-center shadow-2xl">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 text-4xl">
                            ⚠️
                        </div>

                        <h1 className="mt-6 text-2xl font-bold text-white">
                            Product Not Found
                        </h1>

                        <p className="mt-3 text-gray-400">
                            {error ??
                                "This product doesn't exist."}
                        </p>

                        <button
                            onClick={() =>
                                navigate("/products")
                            }
                            className="mt-7 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-95"
                        >
                            ← Back to Products
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // ==========================================
    // Main UI
    // ==========================================

    return (

        <div className="min-h-screen bg-gray-950">

          


            <main className="px-6 py-10">

                <div className="mx-auto max-w-6xl">


                    {/* Back */}

                    <button
                        onClick={() =>
                            navigate("/products")
                        }
                        className="mb-8 flex items-center gap-2 text-gray-400 transition hover:text-white"
                    >
                        <span className="text-xl">
                            ←
                        </span>

                        Back to Products

                    </button>


                    {/* Product Card */}

                    <div className="overflow-hidden rounded-3xl border border-gray-800 bg-gray-900 shadow-2xl">

                        <div className="grid md:grid-cols-2">


                            {/* ==================================
                                IMAGE
                            ================================== */}

                            <div className="flex min-h-[450px] items-center justify-center bg-gray-800/50 p-8">

                                {product.image_url ? (

                                    <img
                                        src={`http://localhost:3000/images/${product.image_url}`}
                                        alt={product.name}
                                        className="max-h-[500px] w-full rounded-2xl object-contain transition duration-500 hover:scale-105"
                                    />

                                ) : (

                                    <div className="flex h-96 w-full items-center justify-center rounded-2xl bg-gray-800">

                                        <div className="text-center">

                                            <div className="text-6xl">
                                                📦
                                            </div>

                                            <p className="mt-4 text-gray-500">
                                                No Image Available
                                            </p>

                                        </div>

                                    </div>

                                )}

                            </div>


                            {/* ==================================
                                DETAILS
                            ================================== */}

                            <div className="flex flex-col justify-center p-8 md:p-12">


                                {/* Stock */}

                                <div>

                                    {product.stock > 0 ? (

                                        <span className="rounded-full bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400">

                                            ✓ In Stock

                                        </span>

                                    ) : (

                                        <span className="rounded-full bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400">

                                            Out of Stock

                                        </span>

                                    )}

                                </div>


                                {/* Name */}

                                <h1 className="mt-6 text-4xl font-bold tracking-tight text-white md:text-5xl">

                                    {product.name}

                                </h1>


                                {/* ID */}

                                <p className="mt-3 text-sm text-gray-500">

                                    Product ID #{product.id}

                                </p>


                                {/* Description */}

                                <div className="mt-8">

                                    <p className="text-xs font-semibold uppercase tracking-widest text-gray-500">
                                        Description
                                    </p>

                                    <p className="mt-3 text-lg leading-8 text-gray-300">
                                        {product.description}
                                    </p>

                                </div>


                                {/* Price */}

                                <div className="mt-8">

                                    <p className="text-sm text-gray-500">
                                        Price
                                    </p>

                                    <p className="mt-1 text-4xl font-bold text-blue-400">

                                        ₹
                                        {Number(
                                            product.price
                                        ).toLocaleString(
                                            "en-IN"
                                        )}

                                    </p>

                                </div>


                                {/* Stock Count */}

                                <div className="mt-6 flex items-center gap-2">

                                    <span className="text-gray-500">
                                        Available:
                                    </span>

                                    <span className="font-semibold text-white">
                                        {product.stock} units
                                    </span>

                                </div>


                                {/* Add To Cart */}

                                <button
                                    disabled={
                                        product.stock <= 0
                                    }
                                    onClick={() =>
                                        addToCart(product)
                                    }
                                    className="mt-8 w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-gray-700 disabled:text-gray-500 disabled:shadow-none"
                                >

                                    {product.stock > 0
                                        ? "🛒 Add to Cart"
                                        : "Out of Stock"}

                                </button>


                                {/* Continue Shopping */}

                                <button
                                    onClick={() =>
                                        navigate(
                                            "/products"
                                        )
                                    }
                                    className="mt-4 w-full rounded-2xl border border-gray-700 py-4 font-semibold text-gray-300 transition hover:border-gray-500 hover:bg-gray-800 hover:text-white"
                                >
                                    Continue Shopping
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </main>

        </div>

    );

}


export default ProductDetailsPage;