import {
    useEffect,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";

import {
    fetchOrders,
    deleteOrder,
    type Order,
} from "../api/orderApi";


// ==================================================
// ORDERS PAGE
// ==================================================

function OrdersPage() {

    const [
        orders,
        setOrders,
    ] = useState<Order[]>([]);


    const [
        loading,
        setLoading,
    ] = useState(true);


    const [
        error,
        setError,
    ] = useState("");


    const [
        deletingOrderId,
        setDeletingOrderId,
    ] = useState<number | null>(null);


    // ==================================================
    // IMAGE URL HELPER
    // ==================================================

    const getImageUrl = (
        image?: string | null
    ): string => {

        if (!image) {

            return "";

        }


        // Already complete URL

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {

            return image;

        }


        // Already absolute path

        if (image.startsWith("/")) {

            return `http://localhost:3000${image}`;

        }


        // Filename from database

        return `http://localhost:3000/images/${image}`;

    };


    // ==================================================
    // LOAD ORDERS
    // ==================================================

    useEffect(() => {

        const loadOrders = async () => {

            try {

                setLoading(true);

                setError("");


                const data =
                    await fetchOrders();


                console.log(
                    "ORDERS:",
                    data
                );


                setOrders(data);

            }
            catch (error: unknown) {

                console.error(
                    "Failed to load orders:",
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


                setError(
                    apiError.response?.data?.message ||
                    "Unable to load orders."
                );

            }
            finally {

                setLoading(false);

            }

        };


        loadOrders();

    }, []);


    // ==================================================
    // DELETE ORDER
    // ==================================================

    const handleDeleteOrder = async (
        orderId: number
    ) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this order?"
            );


        if (!confirmed) {

            return;

        }


        try {

            setDeletingOrderId(
                orderId
            );


            await deleteOrder(
                orderId
            );


            // Remove order from UI immediately

            setOrders(
                (currentOrders) =>
                    currentOrders.filter(
                        (order) =>
                            order.id !== orderId
                    )
            );

        }
        catch (error: unknown) {

            console.error(
                "Failed to delete order:",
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


            window.alert(
                apiError.response?.data?.message ||
                "Unable to delete order."
            );

        }
        finally {

            setDeletingOrderId(
                null
            );

        }

    };


    // ==================================================
    // STATUS CLASS
    // ==================================================

    const getStatusClass = (
        status?: string
    ): string => {

        switch (
            status?.toLowerCase()
        ) {

            case "delivered":

                return "bg-green-500/10 text-green-400 border-green-500/20";


            case "cancelled":

                return "bg-red-500/10 text-red-400 border-red-500/20";


            case "shipped":

                return "bg-purple-500/10 text-purple-400 border-purple-500/20";


            case "processing":

                return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";


            case "pending":

                return "bg-blue-500/10 text-blue-400 border-blue-500/20";


            default:

                return "bg-gray-500/10 text-gray-400 border-gray-500/20";

        }

    };


    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {

        return (

            <div className="min-h-screen bg-gray-950">

                <div className="flex min-h-[70vh] items-center justify-center">

                    <div className="text-center">

                        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-gray-700 border-t-blue-500" />

                        <p className="mt-4 text-gray-400">
                            Loading your orders...
                        </p>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // ERROR
    // ==================================================

    if (error) {

        return (

            <div className="min-h-screen bg-gray-950 px-6 py-10">

                <div className="mx-auto max-w-5xl">

                    <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center">

                        <div className="text-5xl">
                            ⚠️
                        </div>


                        <h1 className="mt-4 text-2xl font-bold text-white">
                            Unable to load orders
                        </h1>


                        <p className="mt-2 text-red-300">
                            {error}
                        </p>


                        <button
                            type="button"
                            onClick={() =>
                                window.location.reload()
                            }
                            className="mt-6 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // MAIN
    // ==================================================

    return (

        <div className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6">

            <div className="mx-auto max-w-6xl">


                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                            Account
                        </p>


                        <h1 className="mt-2 text-4xl font-black tracking-tight text-white sm:text-5xl">
                            My Orders
                        </h1>


                        <p className="mt-3 text-gray-400">
                            View and track all your orders.
                        </p>

                    </div>


                    {/* ORDER COUNT */}

                    {orders.length > 0 && (

                        <div className="w-fit rounded-2xl border border-gray-800 bg-gray-900 px-5 py-4">

                            <p className="text-xs uppercase tracking-wider text-gray-500">
                                Total Orders
                            </p>


                            <p className="mt-1 text-2xl font-black text-white">
                                {orders.length}
                            </p>

                        </div>

                    )}

                </div>


                {/* ==================================================
                    EMPTY
                ================================================== */}

                {orders.length === 0 ? (

                    <div className="rounded-3xl border border-gray-800 bg-gray-900 px-6 py-20 text-center">

                        <div className="text-7xl">
                            📦
                        </div>


                        <h2 className="mt-6 text-2xl font-bold text-white">
                            No orders yet
                        </h2>


                        <p className="mx-auto mt-2 max-w-md text-gray-400">
                            You haven't placed any orders yet.
                            Start shopping to see your orders here.
                        </p>


                        <Link
                            to="/products"
                            className="mt-7 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500 active:scale-95"
                        >
                            Start Shopping
                        </Link>

                    </div>

                ) : (

                    /* ==================================================
                       ORDER LIST
                    ================================================== */

                    <div className="space-y-5">

                        {orders.map(
                            (order) => {

                                const itemCount =
                                    order.items?.reduce(
                                        (
                                            total,
                                            item
                                        ) => {

                                            return (
                                                total +
                                                item.quantity
                                            );

                                        },
                                        0
                                    ) || 0;


                                const firstItem =
                                    order.items?.[0];


                                const firstProduct =
                                    firstItem?.product;


                                const isDeleting =
                                    deletingOrderId ===
                                    order.id;


                                return (

                                    <div
                                        key={order.id}
                                        className={`
                                            overflow-hidden
                                            rounded-3xl
                                            border
                                            bg-gray-900
                                            transition
                                            ${
                                                isDeleting
                                                    ? "border-red-500/30 opacity-60"
                                                    : "border-gray-800 hover:border-gray-700"
                                            }
                                        `}
                                    >

                                        {/* ==================================================
                                            TOP
                                        ================================================== */}

                                        <div className="p-6">

                                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">


                                                {/* ORDER INFO */}

                                                <div>

                                                    <div className="flex flex-wrap items-center gap-3">

                                                        <h2 className="text-xl font-bold text-white">

                                                            Order #

                                                            {order.id}

                                                        </h2>


                                                        <span
                                                            className={`
                                                                rounded-full
                                                                border
                                                                px-3 py-1
                                                                text-xs
                                                                font-semibold
                                                                ${getStatusClass(
                                                                    order.status
                                                                )}
                                                            `}
                                                        >

                                                            {order.status}

                                                        </span>

                                                    </div>


                                                    <p className="mt-2 text-sm text-gray-500">

                                                        Placed on{" "}

                                                        {new Date(
                                                            order.createdAt
                                                        ).toLocaleDateString(
                                                            "en-IN",
                                                            {
                                                                day: "numeric",
                                                                month: "long",
                                                                year: "numeric",
                                                            }
                                                        )}

                                                    </p>

                                                </div>


                                                {/* TOTAL */}

                                                <div className="sm:text-right">

                                                    <p className="text-xs uppercase tracking-wider text-gray-500">
                                                        Total
                                                    </p>


                                                    <p className="mt-1 text-2xl font-black text-blue-400">

                                                        ₹
                                                        {Number(
                                                            order.totalAmount
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}

                                                    </p>

                                                </div>

                                            </div>


                                            {/* DIVIDER */}

                                            <div className="my-5 border-t border-gray-800" />


                                            {/* ==================================================
                                                PRODUCT PREVIEW
                                            ================================================== */}

                                            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">


                                                {/* ==================================================
                                                    PRODUCT IMAGES
                                                ================================================== */}

                                                <div className="flex -space-x-3">

                                                    {order.items
                                                        ?.slice(0, 3)
                                                        .map(
                                                            (item) => {

                                                                const product =
                                                                    item.product;


                                                                const productData =
                                                                    product as
                                                                    {
                                                                        image_url?: string | null;
                                                                        imageUrl?: string | null;
                                                                        image?: string | null;
                                                                    }
                                                                    | undefined;


                                                                const rawImage =
                                                                    productData?.image_url ||
                                                                    productData?.imageUrl ||
                                                                    productData?.image ||
                                                                    "";


                                                                const imageUrl =
                                                                    getImageUrl(
                                                                        rawImage
                                                                    );


                                                                const productName =
                                                                    product?.name ||
                                                                    item.productName ||
                                                                    "Product";


                                                                return (

                                                                    <div
                                                                        key={item.id}
                                                                        className="h-16 w-16 overflow-hidden rounded-xl border-2 border-gray-900 bg-gray-800"
                                                                    >

                                                                        {imageUrl ? (

                                                                            <img
                                                                                src={imageUrl}
                                                                                alt={productName}
                                                                                className="h-full w-full object-cover"
                                                                                loading="lazy"
                                                                                onError={(
                                                                                    event
                                                                                ) => {

                                                                                    console.error(
                                                                                        "ORDER LIST IMAGE FAILED:",
                                                                                        imageUrl
                                                                                    );


                                                                                    event.currentTarget.style.display =
                                                                                        "none";

                                                                                }}
                                                                            />

                                                                        ) : (

                                                                            <div className="flex h-full w-full items-center justify-center">

                                                                                <span className="text-2xl">
                                                                                    📦
                                                                                </span>

                                                                            </div>

                                                                        )}

                                                                    </div>

                                                                );

                                                            }
                                                        )}

                                                </div>


                                                {/* ==================================================
                                                    ITEM INFO
                                                ================================================== */}

                                                <div className="min-w-0 flex-1">

                                                    <p className="truncate font-semibold text-white">

                                                        {firstProduct?.name ||
                                                            firstItem?.productName ||
                                                            "Order Items"}

                                                    </p>


                                                    {itemCount > 1 && (

                                                        <p className="mt-1 text-sm text-gray-500">

                                                            +{" "}

                                                            {itemCount - 1}

                                                            {" "}

                                                            more{" "}

                                                            {itemCount - 1 === 1
                                                                ? "item"
                                                                : "items"}

                                                        </p>

                                                    )}


                                                    {itemCount === 1 && (

                                                        <p className="mt-1 text-sm text-gray-500">
                                                            1 item
                                                        </p>

                                                    )}

                                                </div>


                                                {/* ==================================================
                                                    PAYMENT
                                                ================================================== */}

                                                <div className="rounded-xl border border-gray-800 bg-gray-800/50 px-4 py-3">

                                                    <p className="text-xs text-gray-500">
                                                        Payment
                                                    </p>


                                                    <p
                                                        className={`
                                                            mt-1 text-sm font-semibold
                                                            ${
                                                                order.paymentStatus?.toLowerCase() ===
                                                                "paid"

                                                                    ? "text-green-400"

                                                                    : "text-yellow-400"
                                                            }
                                                        `}
                                                    >

                                                        {order.paymentStatus ||
                                                            "Pending"}

                                                    </p>

                                                </div>

                                            </div>

                                        </div>


                                        {/* ==================================================
                                            BOTTOM ACTION BAR
                                        ================================================== */}

                                        <div className="flex flex-col gap-3 border-t border-gray-800 bg-gray-950/40 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">


                                            {/* ITEM COUNT */}

                                            <div className="flex items-center gap-2 text-sm text-gray-500">

                                                <span>
                                                    📦
                                                </span>

                                                <span>

                                                    {itemCount}

                                                    {" "}

                                                    {itemCount === 1
                                                        ? "item"
                                                        : "items"}

                                                </span>

                                            </div>


                                            {/* ACTIONS */}

                                            <div className="flex flex-col gap-3 sm:flex-row">


                                                {/* VIEW */}

                                                <Link
                                                    to={`/orders/${order.id}`}
                                                    className={`
                                                        rounded-xl
                                                        bg-blue-600
                                                        px-6 py-3
                                                        text-center
                                                        text-sm
                                                        font-semibold
                                                        text-white
                                                        transition
                                                        hover:bg-blue-500
                                                        active:scale-[0.98]
                                                        ${
                                                            isDeleting
                                                                ? "pointer-events-none opacity-50"
                                                                : ""
                                                        }
                                                    `}
                                                >
                                                    View Order Details →
                                                </Link>


                                                {/* DELETE */}

                                                <button
                                                    type="button"
                                                    disabled={isDeleting}
                                                    onClick={() =>
                                                        handleDeleteOrder(
                                                            order.id
                                                        )
                                                    }
                                                    className={`
                                                        rounded-xl
                                                        border
                                                        px-6 py-3
                                                        text-sm
                                                        font-semibold
                                                        transition
                                                        active:scale-[0.98]
                                                        ${
                                                            isDeleting
                                                                ? "cursor-not-allowed border-red-500/20 bg-red-500/5 text-red-400/50"
                                                                : "border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white"
                                                        }
                                                    `}
                                                >

                                                    {isDeleting
                                                        ? "Deleting..."
                                                        : "Cancel Order"}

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


export default OrdersPage;