import {
    useEffect,
    useState,
} from "react";

import {
    Link,
} from "react-router-dom";

import {
    fetchAdminOrders,
    updateAdminOrderStatus,
    type AdminOrder,
} from "../api/adminApi";


// ==================================================
// ADMIN ORDERS PAGE
// ==================================================

function AdminOrdersPage() {

    const [
        orders,
        setOrders,
    ] = useState<AdminOrder[]>([]);


    const [
        loading,
        setLoading,
    ] = useState(true);


    const [
        error,
        setError,
    ] = useState("");


    const [
        updatingId,
        setUpdatingId,
    ] = useState<number | null>(null);


    // ==================================================
    // LOAD ORDERS
    // ==================================================

    const loadOrders = async () => {

        try {

            setLoading(true);

            setError("");


            const data =
                await fetchAdminOrders();


            setOrders(data);

        }
        catch (error: unknown) {

            console.error(
                "Failed to load admin orders:",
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


    useEffect(() => {

        loadOrders();

    }, []);


    // ==================================================
    // STATUS UPDATE
    // ==================================================

    const handleStatusChange = async (
        orderId: number,
        status: string
    ) => {

        try {

            setUpdatingId(orderId);


            const updatedOrder =
                await updateAdminOrderStatus(
                    orderId,
                    status
                );


            setOrders(
                currentOrders =>
                    currentOrders.map(
                        order =>
                            order.id === orderId
                                ? updatedOrder
                                : order
                    )
            );

        }
        catch (error: unknown) {

            console.error(
                "Failed to update order:",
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


            alert(
                apiError.response?.data?.message ||
                "Failed to update order status."
            );

        }
        finally {

            setUpdatingId(null);

        }

    };


    // ==================================================
    // STATUS STYLE
    // ==================================================

    const getStatusClass = (
        status: string
    ) => {

        switch (
            status.toLowerCase()
        ) {

            case "delivered":

                return "bg-green-500/10 text-green-400 border-green-500/20";


            case "cancelled":

                return "bg-red-500/10 text-red-400 border-red-500/20";


            case "shipped":

                return "bg-purple-500/10 text-purple-400 border-purple-500/20";


            case "processing":

                return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";


            default:

                return "bg-blue-500/10 text-blue-400 border-blue-500/20";

        }

    };


    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-slate-950">

                <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-700 border-t-blue-500" />

            </div>

        );

    }


    // ==================================================
    // MAIN
    // ==================================================

    return (

        <div className="min-h-screen bg-slate-950 text-white">

            <div className="mx-auto max-w-7xl px-6 py-10">


                {/* HEADER */}

                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                    <div>

                        <Link
                            to="/admin"
                            className="text-sm font-medium text-blue-400 hover:text-blue-300"
                        >
                            ← Back to Dashboard
                        </Link>


                        <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-blue-400">
                            MagicKart Admin
                        </p>


                        <h1 className="mt-2 text-4xl font-black">
                            All Orders
                        </h1>


                        <p className="mt-2 text-slate-400">
                            View and manage all customer orders.
                        </p>

                    </div>


                    <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-4">

                        <p className="text-xs uppercase tracking-wider text-slate-500">
                            Total Orders
                        </p>


                        <p className="mt-1 text-2xl font-black">
                            {orders.length}
                        </p>

                    </div>

                </div>


                {/* ERROR */}

                {error && (

                    <div className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-red-400">

                        {error}

                    </div>

                )}


                {/* EMPTY */}

                {orders.length === 0 ? (

                    <div className="rounded-3xl border border-slate-800 bg-slate-900 py-20 text-center">

                        <div className="text-6xl">
                            📦
                        </div>


                        <h2 className="mt-5 text-2xl font-bold">
                            No orders yet
                        </h2>


                        <p className="mt-2 text-slate-400">
                            There are currently no customer orders.
                        </p>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {orders.map(order => (

                            <div
                                key={order.id}
                                className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"
                            >

                                {/* ORDER HEADER */}

                                <div className="border-b border-slate-800 p-6">

                                    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


                                        {/* LEFT */}

                                        <div>

                                            <div className="flex flex-wrap items-center gap-3">

                                                <h2 className="text-xl font-bold">

                                                    Order #{order.id}

                                                </h2>


                                                <span
                                                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusClass(
                                                        order.status
                                                    )}`}
                                                >

                                                    {order.status}

                                                </span>

                                            </div>


                                            <p className="mt-2 text-sm text-slate-500">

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

                                        <div className="lg:text-right">

                                            <p className="text-xs uppercase tracking-wider text-slate-500">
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

                                </div>


                                {/* CUSTOMER */}

                                <div className="grid gap-4 border-b border-slate-800 p-6 md:grid-cols-2">


                                    <div className="rounded-2xl bg-slate-800/50 p-4">

                                        <p className="text-xs uppercase tracking-wider text-slate-500">
                                            Customer
                                        </p>


                                        <p className="mt-2 font-semibold">
                                            {order.user?.name ||
                                                "Unknown Customer"}
                                        </p>


                                        <p className="mt-1 text-sm text-slate-400">
                                            {order.user?.email || "-"}
                                        </p>

                                    </div>


                                    <div className="rounded-2xl bg-slate-800/50 p-4">

                                        <p className="text-xs uppercase tracking-wider text-slate-500">
                                            Shipping Address
                                        </p>


                                        <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-300">
                                            {order.shippingAddress}
                                        </p>

                                    </div>

                                </div>


                                {/* ITEMS */}

                                <div className="p-6">

                                    <h3 className="mb-4 font-bold">
                                        Ordered Items
                                    </h3>


                                    <div className="space-y-3">

                                        {order.items.map(item => {

                                            const image =
                                                item.product?.image_url;


                                            return (

                                                <div
                                                    key={item.id}
                                                    className="flex items-center gap-4 rounded-2xl bg-slate-800/50 p-3"
                                                >

                                                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-800">

                                                        {image ? (

                                                            <img
                                                                src={
                                                                    image.startsWith(
                                                                        "http"
                                                                    )
                                                                        ? image
                                                                        : `http://localhost:3000/images/${image}`
                                                                }
                                                                alt={
                                                                    item.productName
                                                                }
                                                                className="h-full w-full object-cover"
                                                            />

                                                        ) : (

                                                            <div className="flex h-full items-center justify-center text-xl">
                                                                📦
                                                            </div>

                                                        )}

                                                    </div>


                                                    <div className="min-w-0 flex-1">

                                                        <p className="truncate font-semibold">
                                                            {item.productName}
                                                        </p>


                                                        <p className="mt-1 text-sm text-slate-400">

                                                            ₹
                                                            {Number(
                                                                item.price
                                                            ).toLocaleString(
                                                                "en-IN"
                                                            )}

                                                            {" × "}

                                                            {item.quantity}

                                                        </p>

                                                    </div>


                                                    <p className="font-bold text-blue-400">

                                                        ₹
                                                        {(
                                                            Number(
                                                                item.price
                                                            ) *
                                                            item.quantity
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}

                                                    </p>

                                                </div>

                                            );

                                        })}

                                    </div>

                                </div>


                                {/* FOOTER / STATUS CONTROL */}

                                <div className="flex flex-col gap-4 border-t border-slate-800 bg-slate-950/40 p-6 sm:flex-row sm:items-center sm:justify-between">


                                    {/* PAYMENT */}

                                    <div>

                                        <p className="text-xs uppercase tracking-wider text-slate-500">
                                            Payment
                                        </p>


                                        <p
                                            className={
                                                order.paymentStatus?.toLowerCase() ===
                                                "paid"
                                                    ? "mt-1 font-semibold text-green-400"
                                                    : "mt-1 font-semibold text-yellow-400"
                                            }
                                        >

                                            {order.paymentStatus ||
                                                "Pending"}

                                        </p>

                                    </div>


                                    {/* STATUS UPDATE */}

                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

                                        <label className="text-sm text-slate-400">
                                            Update Status
                                        </label>


                                        <select
                                            value={order.status}
                                            disabled={
                                                updatingId === order.id
                                            }
                                            onChange={event =>
                                                handleStatusChange(
                                                    order.id,
                                                    event.target.value
                                                )
                                            }
                                            className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-white outline-none transition focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                                        >

                                            <option value="pending">
                                                Pending
                                            </option>

                                            <option value="processing">
                                                Processing
                                            </option>

                                            <option value="shipped">
                                                Shipped
                                            </option>

                                            <option value="delivered">
                                                Delivered
                                            </option>

                                            <option value="cancelled">
                                                Cancelled
                                            </option>

                                        </select>


                                        {updatingId === order.id && (

                                            <span className="text-xs text-blue-400">
                                                Updating...
                                            </span>

                                        )}

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>

    );

}


export default AdminOrdersPage;