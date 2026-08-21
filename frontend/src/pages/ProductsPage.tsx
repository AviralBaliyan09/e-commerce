import { useEffect, useMemo, useState } from "react";

import { useSearchParams, useNavigate } from "react-router-dom";

import { fetchProducts, type Product } from "../api/productApi";

import ProductCard from "../components/ProductCard";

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
// Sort Options
// ==========================================

type SortOption = "default" | "price-low" | "price-high" | "name-az" | "name-za";

// ==========================================
// Shared theme styles — same tokens as the rest of the app.
// Move into index.css to de-duplicate across components.
// ==========================================

const ThemeStyles = () => (
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Space+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');
        .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
        .font-ticket { font-family: 'Space Mono', monospace; }
        .font-body { font-family: 'Inter', system-ui, sans-serif; }
        .barcode {
            background-image: repeating-linear-gradient(90deg,
                rgba(20,15,31,0.9) 0 2px, transparent 2px 4px,
                rgba(20,15,31,0.9) 4px 5px, transparent 5px 9px,
                rgba(20,15,31,0.9) 9px 12px, transparent 12px 15px);
            height: 14px;
        }
    `}</style>
);

// ==========================================
// Products Page
// ==========================================

function ProductsPage() {
    const navigate = useNavigate();

    // ==========================================
    // URL Search Params
    // ==========================================

    const [searchParams, setSearchParams] = useSearchParams();

    const urlCategory = searchParams.get("category") || "All";

    // ==========================================
    // Products
    // ==========================================

    const [products, setProducts] = useState<Product[]>([]);

    // ==========================================
    // Loading
    // ==========================================

    const [loading, setLoading] = useState(true);

    // ==========================================
    // Error
    // ==========================================

    const [error, setError] = useState<string | null>(null);

    // ==========================================
    // Search
    // ==========================================

    const [search, setSearch] = useState("");

    // ==========================================
    // Category
    // ==========================================

    const [category, setCategory] = useState(urlCategory);

    // ==========================================
    // Maximum Price
    // ==========================================

    const [maxPrice, setMaxPrice] = useState("");

    // ==========================================
    // Stock Filter
    // ==========================================

    const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "out-of-stock">("all");

    // ==========================================
    // Sorting
    // ==========================================

    const [sortBy, setSortBy] = useState<SortOption>("default");

    // ==========================================
    // Sync URL Category
    // ==========================================

    useEffect(() => {
        setCategory(urlCategory);
    }, [urlCategory]);

    // ==========================================
    // Fetch Products
    // ==========================================

    useEffect(() => {
        const getProducts = async () => {
            try {
                setLoading(true);

                setError(null);

                const data = await fetchProducts();

                setProducts(data);
            } catch (error) {
                console.error("Failed to fetch products:", error);

                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };

        getProducts();
    }, []);

    // ==========================================
    // Category Change
    // ==========================================

    const handleCategoryChange = (value: string) => {
        setCategory(value);

        if (value === "All") {
            setSearchParams({});
        } else {
            setSearchParams({ category: value });
        }
    };

    // ==========================================
    // Filter + Search + Sort
    // ==========================================

    const filteredProducts = useMemo(() => {
        let result = [...products];

        // ======================================
        // Search
        // ======================================

        const searchValue = search.trim().toLowerCase();

        if (searchValue) {
            result = result.filter((product) => {
                return (
                    product.name.toLowerCase().includes(searchValue) ||
                    product.description.toLowerCase().includes(searchValue) ||
                    product.category.toLowerCase().includes(searchValue)
                );
            });
        }

        // ======================================
        // Category
        // ======================================

        if (category !== "All") {
            result = result.filter((product) => product.category.toLowerCase() === category.toLowerCase());
        }

        // ======================================
        // Maximum Price
        // ======================================

        if (maxPrice) {
            const price = Number(maxPrice);

            if (!Number.isNaN(price)) {
                result = result.filter((product) => Number(product.price) <= price);
            }
        }

        // ======================================
        // Stock
        // ======================================

        if (stockFilter === "in-stock") {
            result = result.filter((product) => product.stock > 0);
        }

        if (stockFilter === "out-of-stock") {
            result = result.filter((product) => product.stock <= 0);
        }

        // ======================================
        // Sorting
        // ======================================

        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => Number(a.price) - Number(b.price));
                break;

            case "price-high":
                result.sort((a, b) => Number(b.price) - Number(a.price));
                break;

            case "name-az":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;

            case "name-za":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;

            default:
                break;
        }

        return result;
    }, [products, search, category, maxPrice, stockFilter, sortBy]);

    // ==========================================
    // Reset Filters
    // ==========================================

    const resetFilters = () => {
        setSearch("");

        setCategory("All");

        setMaxPrice("");

        setStockFilter("all");

        setSortBy("default");

        setSearchParams({});
    };

    // ==========================================
    // Loading UI
    // ==========================================

    if (loading) {
        return (
            <div className="min-h-screen bg-[#140F1F]">
                <ThemeStyles />

                <div className="flex min-h-[80vh] items-center justify-center">
                    <div className="text-center">
                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#F4EFE1]/10 border-t-[#FFB020]" />

                        <p className="font-body mt-5 text-lg text-[#F4EFE1]/50">Loading products...</p>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================
    // Error UI
    // ==========================================

    if (error) {
        return (
            <div className="min-h-screen bg-[#140F1F]">
                <ThemeStyles />

                <div className="flex min-h-[80vh] items-center justify-center px-6">
                    <div className="max-w-md rounded-3xl border border-[#FF6B5B]/25 bg-[#FF6B5B]/10 p-8 text-center">
                        <div className="text-4xl">⚠️</div>

                        <h1 className="font-display mt-4 text-2xl font-bold text-[#F4EFE1]">Something went wrong</h1>

                        <p className="font-body mt-2 text-[#FF9C90]">{error}</p>
                    </div>
                </div>
            </div>
        );
    }

    // ==========================================
    // Main UI
    // ==========================================

    return (
        <div className="min-h-screen bg-[#140F1F] text-[#F4EFE1]">
            <ThemeStyles />

            <main className="px-4 py-8 sm:px-6 lg:py-10">
                <div className="mx-auto max-w-7xl">

                    {/* =================================
                        STORE HEADER
                    ================================= */}

                    <div className="mb-10">
                        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

                            {/* =================================
                                TITLE
                            ================================= */}

                            <div>
                                <p className="font-ticket mb-2 text-xs uppercase tracking-[0.25em] text-[#FFB020]">Our Collection</p>

                                <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#F4EFE1] sm:text-5xl">
                                    {category === "All" ? "Explore Products" : category}
                                </h1>

                                <p className="font-body mt-3 max-w-2xl text-[#F4EFE1]/50">
                                    {category === "All"
                                        ? "Discover products, search through the collection and find exactly what you're looking for."
                                        : `Explore our ${category.toLowerCase()} collection and find something you'll love.`}
                                </p>
                            </div>

                            {/* =================================
                                HEADER ACTIONS
                            ================================= */}

                            <div className="flex flex-wrap items-center gap-3">

                                {/* =================================
                                    PRODUCT COUNT
                                ================================= */}

                                <div className="rounded-2xl border border-dashed border-[#F4EFE1]/15 bg-[#1C1530] px-5 py-4">
                                    <p className="font-ticket text-[10px] uppercase tracking-wider text-[#F4EFE1]/40">Showing</p>

                                    <p className="font-display mt-1 text-2xl font-bold text-[#F4EFE1]">
                                        {filteredProducts.length}
                                        <span className="ml-2 text-sm font-normal text-[#F4EFE1]/40">of {products.length}</span>
                                    </p>
                                </div>

                                {/* =================================
                                    WISHLIST
                                ================================= */}

                                <button
                                    type="button"
                                    onClick={() => navigate("/wishlist")}
                                    className="font-display flex items-center gap-2 rounded-2xl border border-[#FF6B5B]/30 bg-[#FF6B5B]/10 px-5 py-4 font-semibold text-[#FF6B5B] transition hover:border-[#FF6B5B]/50 hover:bg-[#FF6B5B]/20 active:scale-95"
                                >
                                    <span className="text-lg">❤️</span>
                                    <span>Wishlist</span>
                                </button>

                                {/* =================================
                                    MY ORDERS
                                ================================= */}

                                <button
                                    type="button"
                                    onClick={() => navigate("/orders")}
                                    className="font-display flex items-center gap-2 rounded-2xl bg-[#FFB020] px-5 py-4 font-semibold text-[#140F1F] shadow-lg shadow-[#FFB020]/10 transition hover:bg-[#FFC04D] active:scale-95"
                                >
                                    <span className="text-lg">📦</span>
                                    <span>My Orders</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* =================================
                        SEARCH
                    ================================= */}

                    <div className="mb-6">
                        <div className="relative">
                            <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-xl">🔍</span>

                            <input
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search products..."
                                className="font-body w-full rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] py-4 pl-14 pr-5 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:border-[#FFB020]/50 focus:ring-2 focus:ring-[#FFB020]/15"
                            />
                        </div>
                    </div>

                    {/* =================================
                        FILTERS
                    ================================= */}

                    <div className="mb-10 rounded-2xl border border-[#F4EFE1]/10 bg-[#1C1530] p-5">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

                            {/* Category */}

                            <div>
                                <label htmlFor="category" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/45">
                                    Category
                                </label>

                                <select
                                    id="category"
                                    value={category}
                                    onChange={(event) => handleCategoryChange(event.target.value)}
                                    className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F] px-4 py-3 text-[#F4EFE1] outline-none transition focus:border-[#FFB020]/50 focus:ring-2 focus:ring-[#FFB020]/15"
                                >
                                    <option value="All">All Categories</option>

                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Maximum Price */}

                            <div>
                                <label htmlFor="max-price" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/45">
                                    Maximum Price
                                </label>

                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F4EFE1]/35">₹</span>

                                    <input
                                        id="max-price"
                                        type="number"
                                        min="0"
                                        value={maxPrice}
                                        onChange={(event) => setMaxPrice(event.target.value)}
                                        placeholder="No limit"
                                        className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F] py-3 pl-9 pr-4 text-[#F4EFE1] outline-none transition placeholder:text-[#F4EFE1]/25 focus:border-[#FFB020]/50"
                                    />
                                </div>
                            </div>

                            {/* Stock */}

                            <div>
                                <label htmlFor="stock-filter" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/45">
                                    Availability
                                </label>

                                <select
                                    id="stock-filter"
                                    value={stockFilter}
                                    onChange={(event) => setStockFilter(event.target.value as "all" | "in-stock" | "out-of-stock")}
                                    className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F] px-4 py-3 text-[#F4EFE1] outline-none transition focus:border-[#FFB020]/50"
                                >
                                    <option value="all">All Products</option>
                                    <option value="in-stock">In Stock</option>
                                    <option value="out-of-stock">Out of Stock</option>
                                </select>
                            </div>

                            {/* Sort */}

                            <div>
                                <label htmlFor="sort" className="font-ticket mb-2 block text-xs uppercase tracking-wide text-[#F4EFE1]/45">
                                    Sort By
                                </label>

                                <select
                                    id="sort"
                                    value={sortBy}
                                    onChange={(event) => setSortBy(event.target.value as SortOption)}
                                    className="font-body w-full rounded-xl border border-[#F4EFE1]/15 bg-[#140F1F] px-4 py-3 text-[#F4EFE1] outline-none transition focus:border-[#FFB020]/50"
                                >
                                    <option value="default">Default</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="name-az">Name: A → Z</option>
                                    <option value="name-za">Name: Z → A</option>
                                </select>
                            </div>

                            {/* Reset */}

                            <div className="flex items-end">
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="font-display w-full rounded-xl border border-[#F4EFE1]/15 px-4 py-3 font-semibold text-[#F4EFE1]/70 transition hover:border-[#F4EFE1]/30 hover:bg-[#F4EFE1]/[0.06] hover:text-[#F4EFE1] active:scale-[0.98]"
                                >
                                    ↻ Reset Filters
                                </button>
                            </div>
                        </div>

                        {/* =================================
                            ACTIVE FILTERS
                        ================================= */}

                        {(category !== "All" || search || maxPrice || stockFilter !== "all" || sortBy !== "default") && (
                            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-dashed border-[#F4EFE1]/15 pt-5">
                                <span className="font-ticket mr-1 text-xs uppercase tracking-wide text-[#F4EFE1]/35">Active:</span>

                                {category !== "All" && (
                                    <span className="font-ticket rounded-full bg-[#FFB020]/10 px-3 py-1 text-xs font-semibold text-[#FFB020]">
                                        📂 {category}
                                    </span>
                                )}

                                {search && (
                                    <span className="font-ticket rounded-full bg-[#F4EFE1]/10 px-3 py-1 text-xs font-semibold text-[#F4EFE1]/70">
                                        🔍 {search}
                                    </span>
                                )}

                                {maxPrice && (
                                    <span className="font-ticket rounded-full bg-[#59E0A6]/10 px-3 py-1 text-xs font-semibold text-[#59E0A6]">
                                        ≤ ₹{maxPrice}
                                    </span>
                                )}

                                {stockFilter === "in-stock" && (
                                    <span className="font-ticket rounded-full bg-[#59E0A6]/10 px-3 py-1 text-xs font-semibold text-[#59E0A6]">
                                        In Stock
                                    </span>
                                )}

                                {stockFilter === "out-of-stock" && (
                                    <span className="font-ticket rounded-full bg-[#FF6B5B]/10 px-3 py-1 text-xs font-semibold text-[#FF6B5B]">
                                        Out of Stock
                                    </span>
                                )}
                            </div>
                        )}
                    </div>

                    {/* =================================
                        PRODUCTS HEADER
                    ================================= */}

                    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="font-display text-2xl font-bold text-[#F4EFE1]">
                                {category === "All" ? "All Products" : `${category} Products`}
                            </h2>

                            {search && (
                                <p className="font-body mt-1 text-sm text-[#F4EFE1]/40">
                                    Search results for <span className="text-[#F4EFE1]/70">"{search}"</span>
                                </p>
                            )}
                        </div>

                        <p className="font-ticket text-xs uppercase tracking-wide text-[#F4EFE1]/35">
                            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
                        </p>
                    </div>

                    {/* =================================
                        EMPTY RESULT
                    ================================= */}

                    {filteredProducts.length === 0 ? (
                        <div className="rounded-3xl border border-dashed border-[#F4EFE1]/15 bg-[#1C1530] px-6 py-16 text-center">
                            <div className="text-6xl">🔎</div>

                            <h3 className="font-display mt-5 text-2xl font-bold text-[#F4EFE1]">No products found</h3>

                            <p className="font-body mx-auto mt-2 max-w-md text-[#F4EFE1]/45">
                                No products match your current search or filters.
                            </p>

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="font-display mt-6 rounded-xl bg-[#FFB020] px-6 py-3 font-bold text-[#140F1F] transition hover:bg-[#FFC04D] active:scale-95"
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        /* =================================
                           PRODUCT GRID
                        ================================= */

                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default ProductsPage;