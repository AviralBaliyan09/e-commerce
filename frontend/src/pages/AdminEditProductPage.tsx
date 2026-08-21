import {
    useEffect,
    useState,
} from "react";

import {
    Link,
    useNavigate,
    useParams,
} from "react-router-dom";

import {
    fetchAdminProduct,
    updateAdminProduct,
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
// Admin Edit Product Page
// ==========================================

function AdminEditProductPage() {

    const { id } =
        useParams();

    const navigate =
        useNavigate();


    // ==========================================
    // Form State
    // ==========================================

    const [name, setName] =
        useState("");

    const [price, setPrice] =
        useState("");

    const [description, setDescription] =
        useState("");

    const [stock, setStock] =
        useState("");

    const [category, setCategory] =
        useState("Electronics");


    // ==========================================
    // UI State
    // ==========================================

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);


    // ==========================================
    // Load Product
    // ==========================================

    useEffect(() => {

        const loadProduct = async () => {

            if (!id) {

                setError(
                    "Invalid product ID."
                );

                setLoading(false);

                return;

            }


            const productId =
                Number(id);


            if (
                Number.isNaN(productId) ||
                productId <= 0
            ) {

                setError(
                    "Invalid product ID."
                );

                setLoading(false);

                return;

            }


            try {

                setLoading(true);

                setError(null);


                const product =
                    await fetchAdminProduct(
                        productId
                    );


                // ==================================
                // Fill Existing Product Data
                // ==================================

                setName(
                    product.name ?? ""
                );

                setPrice(
                    String(
                        product.price ?? ""
                    )
                );

                setDescription(
                    product.description ?? ""
                );

                setStock(
                    String(
                        product.stock ?? ""
                    )
                );

                setCategory(
                    product.category ||
                    "Electronics"
                );

            }
            catch (error) {

                console.error(
                    "Load admin product error:",
                    error
                );


                setError(
                    "Failed to load product."
                );

            }
            finally {

                setLoading(false);

            }

        };


        loadProduct();

    }, [id]);


    // ==========================================
    // Submit Update
    // ==========================================

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        setError(null);


        // ==================================
        // Validate ID
        // ==================================

        if (!id) {

            setError(
                "Invalid product ID."
            );

            return;

        }


        const productId =
            Number(id);


        if (
            Number.isNaN(productId) ||
            productId <= 0
        ) {

            setError(
                "Invalid product ID."
            );

            return;

        }


        // ==================================
        // Validate Required Fields
        // ==================================

        if (
            !name.trim() ||
            price === "" ||
            !description.trim() ||
            stock === "" ||
            !category
        ) {

            setError(
                "Please fill all required fields."
            );

            return;

        }


        // ==================================
        // Convert Numbers
        // ==================================

        const numericPrice =
            Number(price);

        const numericStock =
            Number(stock);


        // ==================================
        // Validate Numbers
        // ==================================

        if (
            Number.isNaN(numericPrice) ||
            Number.isNaN(numericStock)
        ) {

            setError(
                "Price and stock must be valid numbers."
            );

            return;

        }


        // ==================================
        // Validate Negative Values
        // ==================================

        if (
            numericPrice < 0 ||
            numericStock < 0
        ) {

            setError(
                "Price and stock cannot be negative."
            );

            return;

        }


        // ==================================
        // Update Product
        // ==================================

        try {

            setSaving(true);


            await updateAdminProduct(

                productId,

                {

                    name:
                        name.trim(),

                    price:
                        numericPrice,

                    description:
                        description.trim(),

                    stock:
                        numericStock,

                    category:
                        category,

                }

            );


            // ==================================
            // Success
            // ==================================

            navigate(
                "/admin/products"
            );

        }
        catch (error) {

            console.error(
                "Update product error:",
                error
            );


            setError(
                "Failed to update product."
            );

        }
        finally {

            setSaving(false);

        }

    };


    // ==========================================
    // Loading Screen
    // ==========================================

    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-slate-950">

                <div className="flex flex-col items-center">

                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

                    <p className="mt-4 text-sm text-slate-400">
                        Loading product...
                    </p>

                </div>

            </div>

        );

    }


    // ==========================================
    // Page
    // ==========================================

    return (

        <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 sm:py-10">

            <div className="mx-auto max-w-3xl">


                {/* ==================================
                    Header
                ================================== */}

                <div className="mb-8">

                    <Link
                        to="/admin/products"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                        ← Back to Products
                    </Link>


                    <div className="mt-6">

                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                            MagicKart Admin
                        </p>


                        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                            Edit Product
                        </h1>


                        <p className="mt-2 text-sm text-slate-400 sm:text-base">
                            Update the details of your MagicKart product.
                        </p>

                    </div>

                </div>


                {/* ==================================
                    Form
                ================================== */}

                <form
                    onSubmit={handleSubmit}
                    className="rounded-3xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8"
                >


                    {/* ==================================
                        Error
                    ================================== */}

                    {error && (

                        <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">

                            {error}

                        </div>

                    )}


                    {/* ==================================
                        Product Name
                    ================================== */}

                    <FormField
                        label="Product Name"
                        htmlFor="name"
                    >

                        <input
                            id="name"
                            type="text"
                            value={name}
                            onChange={(event) =>
                                setName(
                                    event.target.value
                                )
                            }
                            placeholder="e.g. Premium Headphones"
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            required
                        />

                    </FormField>


                    {/* ==================================
                        Category
                    ================================== */}

                    <FormField
                        label="Category"
                        htmlFor="category"
                    >

                        <select
                            id="category"
                            value={category}
                            onChange={(event) =>
                                setCategory(
                                    event.target.value
                                )
                            }
                            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            required
                        >

                            {categories.map(
                                (item) => (

                                    <option
                                        key={item}
                                        value={item}
                                    >
                                        {item}
                                    </option>

                                )
                            )}

                        </select>

                    </FormField>


                    {/* ==================================
                        Price + Stock
                    ================================== */}

                    <div className="grid gap-5 sm:grid-cols-2">


                        {/* Price */}

                        <FormField
                            label="Price"
                            htmlFor="price"
                        >

                            <div className="relative">

                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    ₹
                                </span>


                                <input
                                    id="price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={price}
                                    onChange={(event) =>
                                        setPrice(
                                            event.target.value
                                        )
                                    }
                                    placeholder="999"
                                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 pl-9 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                    required
                                />

                            </div>

                        </FormField>


                        {/* Stock */}

                        <FormField
                            label="Stock"
                            htmlFor="stock"
                        >

                            <input
                                id="stock"
                                type="number"
                                min="0"
                                step="1"
                                value={stock}
                                onChange={(event) =>
                                    setStock(
                                        event.target.value
                                    )
                                }
                                placeholder="50"
                                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                                required
                            />

                        </FormField>

                    </div>


                    {/* ==================================
                        Description
                    ================================== */}

                    <FormField
                        label="Description"
                        htmlFor="description"
                    >

                        <textarea
                            id="description"
                            value={description}
                            onChange={(event) =>
                                setDescription(
                                    event.target.value
                                )
                            }
                            rows={6}
                            placeholder="Describe your product..."
                            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            required
                        />

                    </FormField>


                    {/* ==================================
                        Buttons
                    ================================== */}

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                        <Link
                            to="/admin/products"
                            className="rounded-xl border border-slate-700 px-6 py-3 text-center font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
                        >
                            Cancel
                        </Link>


                        <button
                            type="submit"
                            disabled={saving}
                            className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            {saving
                                ? "Saving Changes..."
                                : "Save Changes"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}


// ==========================================
// Reusable Form Field
// ==========================================

function FormField({
    label,
    htmlFor,
    children,
}: {
    label: string;
    htmlFor: string;
    children: React.ReactNode;
}) {

    return (

        <div className="mb-5">

            <label
                htmlFor={htmlFor}
                className="mb-2 block text-sm font-semibold text-slate-300"
            >
                {label}
            </label>

            {children}

        </div>

    );

}


export default AdminEditProductPage;