import {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";

import {
    deleteAdminProduct,
    fetchAdminProducts,
    type AdminProduct,
} from "../api/adminApi";


// ==========================================
// Categories
// ==========================================

const categories = [
    "Electronics",
    "Clothing",
    "Watches",
    "Books",
    "Shoes",
    "Beauty",
    "Home & Kitchen",
    "Sports",
    "Accessories",
    "Other",
];


// ==========================================
// Admin Products Page
// ==========================================

function AdminProductsPage() {

    const [products, setProducts] =
        useState<AdminProduct[]>([]);

    const [loading, setLoading] =
        useState(true);

    const [deletingId, setDeletingId] =
        useState<number | null>(null);

    const [error, setError] =
        useState<string | null>(null);


    // ==========================================
    // Filter State
    // ==========================================

    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [search, setSearch] =
        useState("");


    // ==========================================
    // Load Products
    // ==========================================

    const loadProducts =
        useCallback(async () => {

            try {

                setLoading(true);

                setError(null);


                const data =
                    await fetchAdminProducts();


                setProducts(data);

            }
            catch (error) {

                console.error(
                    "Load admin products error:",
                    error
                );


                setError(
                    "Failed to load products."
                );

            }
            finally {

                setLoading(false);

            }

        }, []);


    // ==========================================
    // Initial Load
    // ==========================================

    useEffect(() => {

        loadProducts();

    }, [loadProducts]);


    // ==========================================
    // Delete Product
    // ==========================================

    const handleDelete = async (
        id: number
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this product?"
            );


        if (!confirmed) {

            return;

        }


        try {

            setDeletingId(id);

            setError(null);


            await deleteAdminProduct(id);


            setProducts(
                previousProducts =>
                    previousProducts.filter(
                        product =>
                            product.id !== id
                    )
            );

        }
        catch (error) {

            console.error(
                "Delete admin product error:",
                error
            );


            setError(
                "Failed to delete product."
            );

        }
        finally {

            setDeletingId(null);

        }

    };


    // ==========================================
    // Image URL
    // ==========================================

    const getImageUrl = (
        imageUrl: string | null
    ) => {

        if (!imageUrl) {

            return null;

        }


        if (
            imageUrl.startsWith("http://") ||
            imageUrl.startsWith("https://")
        ) {

            return imageUrl;

        }


        return `http://localhost:3000/images/${imageUrl}`;

    };


    // ==========================================
    // Filter Products
    // ==========================================

    const filteredProducts =
        useMemo(() => {

            const searchValue =
                search.trim().toLowerCase();


            return products.filter(
                product => {

                    // ==============================
                    // Category Filter
                    // ==============================

                    const categoryMatch =
                        selectedCategory === "All" ||
                        product.category === selectedCategory;


                    // ==============================
                    // Search Filter
                    // ==============================

                    const searchMatch =
                        !searchValue ||
                        product.name
                            .toLowerCase()
                            .includes(searchValue) ||

                        product.description
                            .toLowerCase()
                            .includes(searchValue) ||

                        product.category
                            .toLowerCase()
                            .includes(searchValue);


                    return (
                        categoryMatch &&
                        searchMatch
                    );

                }
            );

        }, [
            products,
            selectedCategory,
            search,
        ]);


    // ==========================================
    // Clear Filters
    // ==========================================

    const clearFilters = () => {

        setSelectedCategory("All");

        setSearch("");

    };


    // ==========================================
    // Page
    // ==========================================

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">


                {/* ==================================
                    Header
                ================================== */}

                <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                            MagicKart Admin
                        </p>


                        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                            Products
                        </h1>


                        <p className="mt-2 text-sm text-slate-400">
                            Manage your store products.
                        </p>

                    </div>


                    <Link
                        to="/admin/products/add"
                        className="rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98]"
                    >
                        + Add Product
                    </Link>

                </div>


                {/* ==================================
                    Error
                ================================== */}

                {error && (

                    <div className="mb-6 flex flex-col gap-3 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-sm text-red-400">
                            {error}
                        </p>


                        <button
                            type="button"
                            onClick={loadProducts}
                            className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
                        >
                            Try Again
                        </button>

                    </div>

                )}


                {/* ==================================
                    Filters
                ================================== */}

                <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-xl sm:p-5">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end">


                        {/* ==============================
                            Search
                        ============================== */}

                        <div className="flex-1">

                            <label
                                htmlFor="product-search"
                                className="mb-2 block text-sm font-semibold text-slate-300"
                            >
                                Search Products
                            </label>


                            <div className="relative">

                                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                                    🔍
                                </span>


                                <input
                                    id="product-search"
                                    type="text"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(
                                            event.target.value
                                        )
                                    }
                                    placeholder="Search by product name, description..."
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-11 pr-4 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                />

                            </div>

                        </div>


                        {/* ==============================
                            Category
                        ============================== */}

                        <div className="w-full lg:w-64">

                            <label
                                htmlFor="category-filter"
                                className="mb-2 block text-sm font-semibold text-slate-300"
                            >
                                Category
                            </label>


                            <select
                                id="category-filter"
                                value={selectedCategory}
                                onChange={(event) =>
                                    setSelectedCategory(
                                        event.target.value
                                    )
                                }
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            >

                                <option value="All">
                                    All Categories
                                </option>


                                {categories.map(
                                    category => (

                                        <option
                                            key={category}
                                            value={category}
                                        >
                                            {category}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        {/* ==============================
                            Clear
                        ============================== */}

                        {(selectedCategory !== "All" ||
                            search) && (

                            <button
                                type="button"
                                onClick={clearFilters}
                                className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
                            >
                                Clear Filters
                            </button>

                        )}

                    </div>


                    {/* ==============================
                        Filter Result
                    ============================== */}

                    {!loading && (

                        <div className="mt-4 flex flex-col gap-2 border-t border-slate-800 pt-4 text-sm sm:flex-row sm:items-center sm:justify-between">

                            <p className="text-slate-400">

                                Showing{" "}

                                <span className="font-semibold text-white">
                                    {filteredProducts.length}
                                </span>{" "}

                                of{" "}

                                <span className="font-semibold text-white">
                                    {products.length}
                                </span>{" "}

                                products

                            </p>


                            {selectedCategory !== "All" && (

                                <p className="text-blue-400">

                                    Category:{" "}

                                    <span className="font-semibold">
                                        {selectedCategory}
                                    </span>

                                </p>

                            )}

                        </div>

                    )}

                </div>


                {/* ==================================
                    Product Table
                ================================== */}

                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">

                    {loading ? (

                        <div className="flex min-h-72 flex-col items-center justify-center">

                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />


                            <p className="mt-4 text-sm text-slate-400">
                                Loading products...
                            </p>

                        </div>

                    ) : filteredProducts.length === 0 ? (

                        /* ==================================
                            Empty / No Filter Result
                        ================================== */

                        <div className="px-6 py-20 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-800 text-3xl">
                                📦
                            </div>


                            <h2 className="mt-5 text-xl font-bold">
                                {products.length === 0
                                    ? "No products found"
                                    : "No matching products"}
                            </h2>


                            <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">

                                {products.length === 0

                                    ? "You don't have any products yet. Add your first product to get started."

                                    : "No products match your current search or category filter."}

                            </p>


                            {products.length === 0 ? (

                                <Link
                                    to="/admin/products/add"
                                    className="mt-6 inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
                                >
                                    + Add Product
                                </Link>

                            ) : (

                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500"
                                >
                                    Clear Filters
                                </button>

                            )}

                        </div>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[1000px]">


                                {/* ==================================
                                    Table Header
                                ================================== */}

                                <thead className="border-b border-slate-800 bg-slate-950/50">

                                    <tr>

                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Product
                                        </th>


                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Category
                                        </th>


                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Price
                                        </th>


                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Stock
                                        </th>


                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Added By
                                        </th>


                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                {/* ==================================
                                    Table Body
                                ================================== */}

                                <tbody className="divide-y divide-slate-800">

                                    {filteredProducts.map(
                                        product => {

                                            const imageUrl =
                                                getImageUrl(
                                                    product.image_url
                                                );


                                            return (

                                                <tr
                                                    key={product.id}
                                                    className="transition hover:bg-slate-800/40"
                                                >


                                                    {/* ==================================
                                                        Product
                                                    ================================== */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex items-center gap-4">


                                                            {/* Image */}

                                                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">

                                                                {imageUrl ? (

                                                                    <img
                                                                        src={imageUrl}
                                                                        alt={product.name}
                                                                        className="h-full w-full object-cover"
                                                                        loading="lazy"
                                                                    />

                                                                ) : (

                                                                    <div className="flex h-full items-center justify-center text-xl">
                                                                        📦
                                                                    </div>

                                                                )}

                                                            </div>


                                                            {/* Details */}

                                                            <div className="min-w-0">

                                                                <p className="font-semibold text-white">
                                                                    {product.name}
                                                                </p>


                                                                <p className="mt-1 max-w-xs truncate text-sm text-slate-400">
                                                                    {product.description}
                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    {/* ==================================
                                                        Category
                                                    ================================== */}

                                                    <td className="px-6 py-4">

                                                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">

                                                            {product.category ||
                                                                "Other"}

                                                        </span>

                                                    </td>


                                                    {/* ==================================
                                                        Price
                                                    ================================== */}

                                                    <td className="px-6 py-4 font-semibold text-white">

                                                        ₹
                                                        {Number(
                                                            product.price
                                                        ).toLocaleString(
                                                            "en-IN",
                                                            {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2,
                                                            }
                                                        )}

                                                    </td>


                                                    {/* ==================================
                                                        Stock
                                                    ================================== */}

                                                    <td className="px-6 py-4">

                                                        <span
                                                            className={
                                                                product.stock <= 5

                                                                    ? "rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400"

                                                                    : product.stock <= 10

                                                                    ? "rounded-full bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-400"

                                                                    : "rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400"
                                                            }
                                                        >

                                                            {product.stock}

                                                        </span>

                                                    </td>


                                                    {/* ==================================
                                                        User
                                                    ================================== */}

                                                    <td className="px-6 py-4">

                                                        {product.user ? (

                                                            <>

                                                                <p className="text-sm font-medium text-white">
                                                                    {product.user.name}
                                                                </p>


                                                                <p className="mt-1 text-xs text-slate-500">
                                                                    {product.user.email}
                                                                </p>

                                                            </>

                                                        ) : (

                                                            <span className="text-sm text-slate-500">
                                                                Unknown
                                                            </span>

                                                        )}

                                                    </td>


                                                    {/* ==================================
                                                        Actions
                                                    ================================== */}

                                                    <td className="px-6 py-4">

                                                        <div className="flex justify-end gap-2">


                                                            {/* Edit */}

                                                            <Link
                                                                to={`/admin/products/${product.id}/edit`}
                                                                className="rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
                                                            >
                                                                Edit
                                                            </Link>


                                                            {/* Delete */}

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDelete(
                                                                        product.id
                                                                    )
                                                                }
                                                                disabled={
                                                                    deletingId ===
                                                                    product.id
                                                                }
                                                                className="rounded-lg bg-red-500/10 px-3 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                                                            >

                                                                {deletingId ===
                                                                product.id

                                                                    ? "Deleting..."

                                                                    : "Delete"}

                                                            </button>

                                                        </div>

                                                    </td>

                                                </tr>

                                            );

                                        }
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </div>


                {/* ==================================
                    Product Count
                ================================== */}

                {!loading &&
                    filteredProducts.length > 0 && (

                        <p className="mt-4 text-sm text-slate-500">

                            Showing{" "}

                            <span className="font-semibold text-slate-300">
                                {filteredProducts.length}
                            </span>{" "}

                            {filteredProducts.length === 1
                                ? "product"
                                : "products"}

                            {selectedCategory !== "All" && (

                                <>
                                    {" "}in{" "}

                                    <span className="font-semibold text-slate-300">
                                        {selectedCategory}
                                    </span>
                                </>

                            )}

                        </p>

                    )}

            </div>

        </div>

    );

}


export default AdminProductsPage;