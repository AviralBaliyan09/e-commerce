import Razorpay from "razorpay";
import crypto from "crypto";


// ==================================================
// RAZORPAY CONFIGURATION
// ==================================================

const keyId =
    process.env.RAZORPAY_KEY_ID;

const keySecret =
    process.env.RAZORPAY_KEY_SECRET;


// ==================================================
// ENV CHECK
// ==================================================

if (!keyId) {

    throw new Error(
        "RAZORPAY_KEY_ID is missing from environment variables"
    );

}


if (!keySecret) {

    throw new Error(
        "RAZORPAY_KEY_SECRET is missing from environment variables"
    );

}


// ==================================================
// RAZORPAY INSTANCE
// ==================================================

const razorpay =
    new Razorpay({

        key_id:
            keyId,

        key_secret:
            keySecret,

    });


// ==================================================
// CREATE RAZORPAY ORDER
// ==================================================

const createRazorpayOrder = async (
    amount: number,
    receipt: string
) => {

    // ==================================================
    // VALIDATE AMOUNT
    // ==================================================

    if (
        !Number.isFinite(amount) ||
        amount <= 0
    ) {

        throw new Error(
            "Invalid payment amount"
        );

    }


    // ==================================================
    // CONVERT RUPEES TO PAISE
    // ==================================================

    const amountInPaise =
        Math.round(
            amount * 100
        );


    if (
        !Number.isInteger(
            amountInPaise
        ) ||
        amountInPaise <= 0
    ) {

        throw new Error(
            "Invalid payment amount"
        );

    }


    // ==================================================
    // CREATE RAZORPAY ORDER
    // ==================================================

    const order =
        await razorpay.orders.create({

            amount:
                amountInPaise,

            currency:
                "INR",

            receipt,

            notes: {

                source:
                    "ecommerce-web",

            },

        });


    return order;

};


// ==================================================
// VERIFY RAZORPAY PAYMENT SIGNATURE
// ==================================================

const verifyPaymentSignature = (
    razorpayOrderId: string,
    razorpayPaymentId: string,
    razorpaySignature: string
): boolean => {

    // ==================================================
    // VALIDATE INPUT
    // ==================================================

    if (
        !razorpayOrderId ||
        !razorpayPaymentId ||
        !razorpaySignature
    ) {

        return false;

    }


    // ==================================================
    // CREATE SIGNATURE BODY
    // ==================================================

    const body =
        `${razorpayOrderId}|${razorpayPaymentId}`;


    // ==================================================
    // GENERATE EXPECTED SIGNATURE
    // ==================================================

    const expectedSignature =
        crypto
            .createHmac(
                "sha256",
                keySecret!
            )
            .update(body)
            .digest("hex");


    // ==================================================
    // SAFE SIGNATURE COMPARISON
    // ==================================================

    try {

        const expectedBuffer =
            Buffer.from(
                expectedSignature,
                "utf8"
            );

        const receivedBuffer =
            Buffer.from(
                razorpaySignature,
                "utf8"
            );


        if (
            expectedBuffer.length !==
            receivedBuffer.length
        ) {

            return false;

        }


        return crypto.timingSafeEqual(
            expectedBuffer,
            receivedBuffer
        );

    }
    catch {

        return false;

    }

};


// ==================================================
// EXPORT
// ==================================================

export default {

    createRazorpayOrder,

    verifyPaymentSignature,

};