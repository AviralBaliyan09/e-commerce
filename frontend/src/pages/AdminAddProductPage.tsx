import {
    useRef,
    useState,
} from "react";

import {
    Link,
    useNavigate,
} from "react-router-dom";

import {
    createAdminProduct,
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


function AdminAddProductPage() {

    const navigate =
        useNavigate();


    const fileInputRef =
        useRef<HTMLInputElement>(null);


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


    const [image, setImage] =
        useState<File | null>(null);


    const [preview, setPreview] =
        useState<string | null>(null);


    // ==========================================
    // UI State
    // ==========================================

    const [loading, setLoading] =
        useState(false);


    const [error, setError] =
        useState<string | null>(null);


    // ==========================================
    // Image Change
    // ==========================================

    const handleImageChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {

        const file =
            event.target.files?.[0];


        if (!file) {

            return;

        }


        // ==============================
        // Validate File Type
        // ==============================

        if (!file.type.startsWith("image/")) {

            setError(
                "Please select a valid image."
            );

            return;

        }


        // ==============================
        // Validate File Size
        // ==============================

        if (file.size > 5 * 1024 * 1024) {

            setError(
                "Image must be smaller than 5MB."
            );

            return;

        }


        setError(null);

        setImage(file);


        // ==============================
        // Preview
        // ==============================

        const imageUrl =
            URL.createObjectURL(file);


        setPreview(imageUrl);

    };


    // ==========================================
    // Submit
    // ==========================================

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {

        event.preventDefault();

        setError(null);


        // ==============================
        // Required Fields
        // ==============================

        if (
            !name.trim() ||
            !price ||
            !description.trim() ||
            stock === "" ||
            !category
        ) {

            setError(
                "Please fill all required fields."
            );

            return;

        }


        // ==============================
        // Validate Price
        // ==============================

        const numericPrice =
            Number(price);


        const numericStock =
            Number(stock);


        if (
            Number.isNaN(numericPrice) ||
            Number.isNaN(numericStock)
        ) {

            setError(
                "Price and stock must be valid numbers."
            );

            return;

        }


        // ==============================
        // Negative Values
        // ==============================

        if (
            numericPrice < 0 ||
            numericStock < 0
        ) {

            setError(
                "Price and stock cannot be negative."
            );

            return;

        }


        // ==============================
        // Submit
        // ==============================

        try {

            setLoading(true);


            await createAdminProduct({

                name:
                    name.trim(),

                price:
                    numericPrice,

                description:
                    description.trim(),

                stock:
                    numericStock,

                category,

                image,

            });


            // ==============================
            // Success
            // ==============================

            navigate(
                "/admin/products"
            );

        }
        catch (error) {

            console.error(
                "Create product error:",
                error
            );


            setError(
                "Failed to create product."
            );

        }
        finally {

            setLoading(false);

        }

    };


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
                            Add Product
                        </h1>


                        <p className="mt-2 text-sm text-slate-400 sm:text-base">
                            Add a new product to your MagicKart store.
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
                        Product Image
                    ================================== */}

                    <div className="mb-8">

                        <label className="mb-3 block text-sm font-semibold text-slate-300">
                            Product Image
                        </label>


                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">


                            {/* Preview */}

                            <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl border border-dashed border-slate-700 bg-slate-950">

                                {preview ? (

                                    <img
                                        src={preview}
                                        alt="Product preview"
                                        className="h-full w-full object-cover"
                                    />

                                ) : (

                                    <div className="flex h-full flex-col items-center justify-center text-slate-500">

                                        <span className="text-3xl">
                                            📷
                                        </span>

                                        <span className="mt-2 text-xs">
                                            No image
                                        </span>

                                    </div>

                                )}

                            </div>


                            {/* Upload */}

                            <div>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={
                                        handleImageChange
                                    }
                                    className="hidden"
                                />


                                <button
                                    type="button"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    className="rounded-xl bg-slate-800 px-5 py-3 text-sm font-semibold transition hover:bg-slate-700"
                                >
                                    Choose Image
                                </button>


                                {image && (

                                    <p className="mt-3 max-w-xs truncate text-xs text-slate-400">
                                        {image.name}
                                    </p>

                                )}


                                <p className="mt-2 text-xs text-slate-500">
                                    JPG, PNG, WEBP • Max 5MB
                                </p>

                            </div>

                        </div>

                    </div>


                    {/* ==================================
                        Product Name
                    ================================== */}

                    <div className="mb-5">

                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-semibold text-slate-300"
                        >
                            Product Name
                        </label>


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

                    </div>


                    {/* ==================================
                        Category
                    ================================== */}

                    <div className="mb-5">

                        <label
                            htmlFor="category"
                            className="mb-2 block text-sm font-semibold text-slate-300"
                        >
                            Category
                        </label>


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

                    </div>


                    {/* ==================================
                        Price + Stock
                    ================================== */}

                    <div className="grid gap-5 sm:grid-cols-2">


                        {/* Price */}

                        <div>

                            <label
                                htmlFor="price"
                                className="mb-2 block text-sm font-semibold text-slate-300"
                            >
                                Price
                            </label>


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

                        </div>


                        {/* Stock */}

                        <div>

                            <label
                                htmlFor="stock"
                                className="mb-2 block text-sm font-semibold text-slate-300"
                            >
                                Stock
                            </label>


                            <input
                                id="stock"
                                type="number"
                                min="0"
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

                        </div>

                    </div>


                    {/* ==================================
                        Description
                    ================================== */}

                    <div className="mt-5">

                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-semibold text-slate-300"
                        >
                            Description
                        </label>


                        <textarea
                            id="description"
                            value={description}
                            onChange={(event) =>
                                setDescription(
                                    event.target.value
                                )
                            }
                            placeholder="Describe your product..."
                            rows={6}
                            className="w-full resize-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                            required
                        />

                    </div>


                    {/* ==================================
                        Buttons
                    ================================== */}

                    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

                        <Link
                            to="/admin/products"
                            className="rounded-xl border border-slate-700 px-6 py-3 text-center font-semibold text-slate-300 transition hover:bg-slate-800"
                        >
                            Cancel
                        </Link>


                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            {loading
                                ? "Creating..."
                                : "Create Product"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}


export default AdminAddProductPage;