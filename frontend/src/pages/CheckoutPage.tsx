import {
    useState,
} from "react";

import {
    useNavigate,
} from "react-router-dom";

import {
    useCart,
} from "../context/CartContext";

import {
    createOrder,
} from "../api/orderApi";

import {
    createPaymentOrder,
    verifyPayment,
} from "../api/paymentApi";


function CheckoutPage() {

    const navigate =
        useNavigate();


    const {
        cart,
        totalPrice,
        refreshCart,
    } = useCart();


    const [
        shippingAddress,
        setShippingAddress,
    ] = useState("");


    const [
        loading,
        setLoading,
    ] = useState(false);


    const [
        error,
        setError,
    ] = useState("");


    // ==================================================
    // EMPTY CART
    // ==================================================

    if (cart.length === 0) {

        return (

            <div className="min-h-screen bg-gray-950 px-6 py-10">

                <div className="mx-auto max-w-3xl">

                    <div className="rounded-3xl border border-gray-800 bg-gray-900 p-10 text-center">

                        <div className="text-5xl">
                            🛒
                        </div>

                        <h1 className="mt-5 text-3xl font-bold text-white">
                            Your cart is empty
                        </h1>

                        <p className="mt-2 text-gray-400">
                            Add some products before checkout.
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/products")
                            }
                            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500"
                        >
                            Browse Products
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // START PAYMENT
    // ==================================================

    const handlePayment = async () => {

        setError("");


        const address =
            shippingAddress.trim();


        // ==================================================
        // ADDRESS VALIDATION
        // ==================================================

        if (!address) {

            setError(
                "Please enter your shipping address."
            );

            return;

        }


        if (address.length < 10) {

            setError(
                "Please enter a complete shipping address."
            );

            return;

        }


        try {

            setLoading(true);


            // ==================================================
            // STEP 1
            // CREATE DATABASE ORDER
            // ==================================================

            const orderResponse =
                await createOrder(
                    address
                );


            console.log(
                "Create order response:",
                orderResponse
            );


            // ==================================================
            // GET DATABASE ORDER ID
            // ==================================================

            const orderId =
                Number(
                    orderResponse?.order?.id
                );


            console.log(
                "Created database order ID:",
                orderId
            );


            if (
                !Number.isInteger(orderId) ||
                orderId <= 0
            ) {

                throw new Error(
                    "Server did not return a valid order ID."
                );

            }


            // ==================================================
            // STEP 2
            // CREATE RAZORPAY ORDER
            // ==================================================

            const paymentOrder =
                await createPaymentOrder(
                    orderId
                );


            console.log(
                "Razorpay order response:",
                paymentOrder
            );


            if (
                !paymentOrder.keyId
            ) {

                throw new Error(
                    "Razorpay key ID is missing."
                );

            }


            if (
                !paymentOrder.razorpayOrderId
            ) {

                throw new Error(
                    "Razorpay order ID is missing."
                );

            }


            if (
                !paymentOrder.amount ||
                paymentOrder.amount <= 0
            ) {

                throw new Error(
                    "Invalid Razorpay payment amount."
                );

            }


            // ==================================================
            // STEP 3
            // RAZORPAY CHECKOUT
            // ==================================================

            const options: RazorpayOptions = {

                key:
                    paymentOrder.keyId,

                amount:
                    paymentOrder.amount,

                currency:
                    paymentOrder.currency,

                name:
                    "E-Commerce",

                description:
                    `Order #${orderId}`,

                order_id:
                    paymentOrder.razorpayOrderId,


                // ==================================================
                // PAYMENT METHODS
                // ==================================================

                config: {

                    display: {

                        sequence: [
                            "block.upi",
                            "card",
                            "netbanking",
                            "wallet",
                        ],

                        preferences: {

                            show_default_blocks:
                                true,

                        },

                    },

                },


                // ==================================================
                // PAYMENT SUCCESS
                // ==================================================

                handler:
                    async (
                        response
                    ) => {

                        try {

                            setError("");

                            setLoading(true);


                            console.log(
                                "Razorpay response:",
                                response
                            );


                            // ==================================================
                            // BASIC RESPONSE VALIDATION
                            // ==================================================

                            if (
                                !response.razorpay_order_id ||
                                !response.razorpay_payment_id ||
                                !response.razorpay_signature
                            ) {

                                throw new Error(
                                    "Incomplete Razorpay payment response."
                                );

                            }


                            // ==================================================
                            // STEP 4
                            // VERIFY PAYMENT
                            // ==================================================

                            const verification =
                                await verifyPayment({

                                    orderId,

                                    razorpayOrderId:
                                        response.razorpay_order_id,

                                    razorpayPaymentId:
                                        response.razorpay_payment_id,

                                    razorpaySignature:
                                        response.razorpay_signature,

                                });


                            console.log(
                                "Payment verification response:",
                                verification
                            );


                            // ==================================================
                            // REFRESH CART
                            // ==================================================

                            await refreshCart();


                            // ==================================================
                            // GO TO ORDER DETAILS
                            // ==================================================

                            navigate(
                                `/orders/${verification.order.id}`
                            );

                        }
                        catch (
                            verificationError: any
                        ) {

                            console.error(
                                "Payment verification error:",
                                verificationError
                            );


                            setError(

                                verificationError
                                    ?.response
                                    ?.data
                                    ?.message ||

                                verificationError?.message ||

                                "Payment verification failed. Please contact support."

                            );

                        }
                        finally {

                            setLoading(false);

                        }

                    },

            };


            // ==================================================
            // CREATE RAZORPAY INSTANCE
            // ==================================================

            const razorpay =
                new Razorpay(
                    options
                );


            // ==================================================
            // PAYMENT FAILED
            // ==================================================

            razorpay.on(
                "payment.failed",
                (
                    response
                ) => {

                    console.error(
                        "Razorpay payment failed:",
                        response
                    );


                    setError(

                        response
                            ?.error
                            ?.description ||

                        "Payment failed. Please try again."

                    );


                    setLoading(false);

                }
            );


            // ==================================================
            // CHECKOUT CLOSED
            // ==================================================

            razorpay.on(
                "modal.closed",
                () => {

                    setLoading(false);

                }
            );


            // ==================================================
            // OPEN RAZORPAY
            // ==================================================

            razorpay.open();

        }
        catch (
            paymentError: any
        ) {

            console.error(
                "Payment initialization error:",
                paymentError
            );


            setError(

                paymentError
                    ?.response
                    ?.data
                    ?.message ||

                paymentError?.message ||

                "Unable to start payment."

            );


            setLoading(false);

        }

    };


    // ==================================================
    // UI
    // ==================================================

    return (

        <div className="min-h-screen bg-gray-950 px-4 py-10 sm:px-6">

            <div className="mx-auto max-w-6xl">


                {/* ==================================================
                    HEADER
                ================================================== */}

                <div className="mb-10">

                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
                        Checkout
                    </p>

                    <h1 className="mt-2 text-4xl font-black text-white">
                        Complete Your Order
                    </h1>

                    <p className="mt-2 text-gray-400">
                        Enter your delivery address and pay securely.
                    </p>

                </div>


                <div className="grid gap-8 lg:grid-cols-3">


                    {/* ==================================================
                        SHIPPING
                    ================================================== */}

                    <div className="lg:col-span-2">

                        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6 sm:p-8">

                            <h2 className="text-2xl font-bold text-white">
                                Shipping Address
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Where should we deliver your order?
                            </p>


                            <label
                                htmlFor="shipping-address"
                                className="mt-6 block text-sm font-medium text-gray-300"
                            >
                                Full Address
                            </label>


                            <textarea
                                id="shipping-address"
                                rows={6}
                                value={
                                    shippingAddress
                                }
                                disabled={
                                    loading
                                }
                                onChange={(
                                    event
                                ) =>
                                    setShippingAddress(
                                        event.target.value
                                    )
                                }
                                placeholder="House no., street, area, city, state, PIN code..."
                                className="mt-2 w-full resize-none rounded-2xl border border-gray-700 bg-gray-800 px-4 py-4 text-white outline-none placeholder:text-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60"
                            />


                            {/* ==================================================
                                ERROR
                            ================================================== */}

                            {error && (

                                <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">

                                    {error}

                                </div>

                            )}


                            {/* ==================================================
                                UPI INFO
                            ================================================== */}

                            <div className="mt-6 rounded-2xl border border-blue-500/20 bg-blue-500/10 p-4">

                                <div className="flex items-start gap-3">

                                    <div className="text-2xl">
                                        📱
                                    </div>

                                    <div>

                                        <p className="font-semibold text-white">
                                            UPI Payment Available
                                        </p>

                                        <p className="mt-1 text-sm text-gray-400">
                                            Razorpay Checkout will show the payment methods available for your account and device, including supported UPI options.
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* ==================================================
                                PAY
                            ================================================== */}

                            <button
                                type="button"
                                disabled={
                                    loading
                                }
                                onClick={
                                    handlePayment
                                }
                                className="mt-6 w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >

                                {loading

                                    ? "Processing..."

                                    : `Pay ₹${totalPrice.toLocaleString(
                                        "en-IN"
                                    )}`

                                }

                            </button>


                            {/* ==================================================
                                BACK
                            ================================================== */}

                            <button
                                type="button"
                                disabled={
                                    loading
                                }
                                onClick={() =>
                                    navigate(
                                        "/cart"
                                    )
                                }
                                className="mt-3 w-full rounded-xl border border-gray-700 py-3 font-semibold text-gray-300 hover:bg-gray-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >

                                Back to Cart

                            </button>

                        </div>

                    </div>


                    {/* ==================================================
                        ORDER SUMMARY
                    ================================================== */}

                    <div>

                        <div className="rounded-3xl border border-gray-800 bg-gray-900 p-6">

                            <h2 className="text-xl font-bold text-white">
                                Order Summary
                            </h2>


                            <div className="mt-6 space-y-4">

                                {cart.map(
                                    (
                                        item
                                    ) => (

                                        <div
                                            key={
                                                item.id
                                            }
                                            className="flex items-start justify-between gap-4"
                                        >

                                            <div>

                                                <p className="font-medium text-gray-200">
                                                    {
                                                        item.product.name
                                                    }
                                                </p>

                                                <p className="mt-1 text-sm text-gray-500">

                                                    ₹
                                                    {Number(
                                                        item.product.price
                                                    ).toLocaleString(
                                                        "en-IN"
                                                    )}

                                                    {" × "}

                                                    {
                                                        item.quantity
                                                    }

                                                </p>

                                            </div>


                                            <p className="font-semibold text-white">

                                                ₹
                                                {(
                                                    Number(
                                                        item.product.price
                                                    ) *
                                                    item.quantity
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}

                                            </p>

                                        </div>

                                    )
                                )}

                            </div>


                            {/* ==================================================
                                TOTAL
                            ================================================== */}

                            <div className="mt-6 border-t border-gray-800 pt-5">

                                <div className="flex items-center justify-between">

                                    <span className="text-lg font-semibold text-gray-400">
                                        Total
                                    </span>

                                    <span className="text-2xl font-black text-blue-400">

                                        ₹
                                        {totalPrice.toLocaleString(
                                            "en-IN"
                                        )}

                                    </span>

                                </div>

                            </div>


                            {/* ==================================================
                                SECURITY
                            ================================================== */}

                            <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-950 p-4">

                                <div className="flex items-center gap-3">

                                    <div className="text-2xl">
                                        🔒
                                    </div>

                                    <div>

                                        <p className="font-semibold text-white">
                                            Secure Payment
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Payment is securely processed through Razorpay.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}


export default CheckoutPage;