import {
    Request,
    Response,
} from "express";

import crypto from "crypto";

import orderRepository
    from "../repositories/orderRepository";

import razorpayService
    from "../services/razorpayServices";


// ==================================================
// CREATE RAZORPAY ORDER
// ==================================================

const createPaymentOrder = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        // ==================================================
        // GET ORDER ID
        // ==================================================

        const orderId =
            Number(
                req.body.orderId
            );


        if (
            !Number.isInteger(orderId) ||
            orderId <= 0
        ) {

            res.status(400).json({

                message:
                    "Invalid order ID",

            });

            return;

        }


        // ==================================================
        // GET USER ORDER
        // ==================================================

        const order =
            await orderRepository.getUserOrderById(
                orderId,
                userId
            );


        if (!order) {

            res.status(404).json({

                message:
                    "Order not found",

            });

            return;

        }


        // ==================================================
        // PAYMENT STATUS
        // ==================================================

        if (
            order.paymentStatus ===
            "paid"
        ) {

            res.status(400).json({

                message:
                    "Order is already paid",

            });

            return;

        }


        // ==================================================
        // AMOUNT
        // ==================================================

        const totalAmount =
            Number(
                order.totalAmount
            );


        if (
            !Number.isFinite(totalAmount) ||
            totalAmount <= 0
        ) {

            res.status(400).json({

                message:
                    "Invalid order amount",

            });

            return;

        }


        // ==================================================
        // CREATE RAZORPAY ORDER
        // ==================================================

        const receipt =
            `order_${order.id}_${Date.now()}`;


        const razorpayOrder =
            await razorpayService.createRazorpayOrder(
                totalAmount,
                receipt
            );


        // ==================================================
        // SAVE RAZORPAY ORDER ID
        // ==================================================

        const attachedOrder =
            await orderRepository.attachRazorpayOrderId(
                order.id,
                userId,
                razorpayOrder.id
            );


        if (!attachedOrder) {

            res.status(404).json({

                message:
                    "Unable to link Razorpay order",

            });

            return;

        }


        // ==================================================
        // RESPONSE
        // ==================================================

        res.status(201).json({

            message:
                "Payment order created successfully",

            orderId:
                order.id,

            razorpayOrderId:
                razorpayOrder.id,

            amount:
                razorpayOrder.amount,

            currency:
                razorpayOrder.currency,

            keyId:
                process.env.RAZORPAY_KEY_ID,

        });

    }
    catch (
        error: unknown
    ) {

        console.error(
            "Create payment order error:",
            error
        );


        const message =
            error instanceof Error
                ? error.message
                : "Unable to create payment order";


        res.status(500).json({

            message,

        });

    }

};


// ==================================================
// VERIFY PAYMENT
// ==================================================

const verifyPayment = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        const {
            orderId,
            razorpayPaymentId,
            razorpayOrderId,
            razorpaySignature,
        } = req.body;


        // ==================================================
        // VALIDATION
        // ==================================================

        const numericOrderId =
            Number(
                orderId
            );


        if (
            !Number.isInteger(
                numericOrderId
            ) ||
            numericOrderId <= 0
        ) {

            res.status(400).json({

                message:
                    "Invalid order ID",

            });

            return;

        }


        if (
            !razorpayPaymentId ||
            !razorpayOrderId ||
            !razorpaySignature
        ) {

            res.status(400).json({

                message:
                    "Missing payment details",

            });

            return;

        }


        // ==================================================
        // GET ORDER
        // ==================================================

        const order =
            await orderRepository.getUserOrderById(
                numericOrderId,
                userId
            );


        if (!order) {

            res.status(404).json({

                message:
                    "Order not found",

            });

            return;

        }


        // ==================================================
        // RAZORPAY ORDER MATCH
        // ==================================================

        if (
            order.razorpayOrderId !==
            razorpayOrderId
        ) {

            res.status(400).json({

                message:
                    "Invalid Razorpay order",

            });

            return;

        }


        // ==================================================
        // SECRET
        // ==================================================

        const keySecret =
            process.env.RAZORPAY_KEY_SECRET;


        if (!keySecret) {

            throw new Error(
                "RAZORPAY_KEY_SECRET is missing"
            );

        }


        // ==================================================
        // GENERATE SIGNATURE
        // ==================================================

        const generatedSignature =
            crypto
                .createHmac(
                    "sha256",
                    keySecret
                )
                .update(
                    `${razorpayOrderId}|${razorpayPaymentId}`
                )
                .digest("hex");


        // ==================================================
        // SAFE SIGNATURE CHECK
        // ==================================================

        const generatedBuffer =
            Buffer.from(
                generatedSignature,
                "utf8"
            );


        const receivedBuffer =
            Buffer.from(
                razorpaySignature,
                "utf8"
            );


        if (
            generatedBuffer.length !==
            receivedBuffer.length
        ) {

            res.status(400).json({

                message:
                    "Payment verification failed",

            });

            return;

        }


        const isValid =
            crypto.timingSafeEqual(
                generatedBuffer,
                receivedBuffer
            );


        if (!isValid) {

            res.status(400).json({

                message:
                    "Payment verification failed",

            });

            return;

        }


        // ==================================================
        // COMPLETE ORDER
        // ==================================================

        const completedOrder =
            await orderRepository.completePaidOrder(
                order.id,
                userId,
                razorpayPaymentId,
                razorpaySignature
            );


        // ==================================================
        // RESPONSE
        // ==================================================

        res.status(200).json({

            message:
                "Payment successful",

            order:
                completedOrder,

        });

    }
    catch (
        error: unknown
    ) {

        console.error(
            "Verify payment error:",
            error
        );


        const message =
            error instanceof Error
                ? error.message
                : "Payment verification failed";


        res.status(500).json({

            message,

        });

    }

};


// ==================================================
// EXPORT
// ==================================================

export default {

    createPaymentOrder,

    verifyPayment,

};