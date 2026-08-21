import axios from "axios";


// ==================================================
// CREATE PAYMENT ORDER RESPONSE
// ==================================================

export interface CreatePaymentOrderResponse {

    message: string;

    orderId: number;

    razorpayOrderId: string;

    amount: number;

    currency: string;

    keyId: string;

}


// ==================================================
// CREATE RAZORPAY ORDER
// ==================================================

export const createPaymentOrder = async (
    orderId: number
): Promise<CreatePaymentOrderResponse> => {

    if (
        !Number.isInteger(orderId) ||
        orderId <= 0
    ) {

        throw new Error(
            "Invalid order ID."
        );

    }


    const response =
        await axios.post(
            "/api/payment/create-order",
            {
                orderId,
            }
        );


    return response.data;

};


// ==================================================
// VERIFY PAYMENT RESPONSE
// ==================================================

export interface VerifyPaymentResponse {

    message: string;

    order: {

        id: number;

        totalAmount: number;

        status: string;

        paymentStatus: string;

        razorpayOrderId:
            string | null;

        razorpayPaymentId:
            string | null;

        shippingAddress:
            string;

        createdAt:
            string;

    };

}


// ==================================================
// VERIFY PAYMENT
// ==================================================

export const verifyPayment = async (
    data: {

        orderId: number;

        razorpayPaymentId:
            string;

        razorpayOrderId:
            string;

        razorpaySignature:
            string;

    }
): Promise<VerifyPaymentResponse> => {

    const response =
        await axios.post(
            "/api/payment/verify",
            data
        );


    return response.data;

};