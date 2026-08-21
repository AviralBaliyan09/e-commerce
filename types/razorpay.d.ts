interface RazorpayPaymentResponse {

    razorpay_payment_id: string;

    razorpay_order_id: string;

    razorpay_signature: string;

}


interface RazorpayPaymentFailedResponse {

    error: {

        code?: string;

        description?: string;

        source?: string;

        step?: string;

        reason?: string;

        metadata?: {

            order_id?: string;

            payment_id?: string;

        };

    };

}


interface RazorpayOptions {

    key: string;

    amount: number;

    currency: string;

    name: string;

    description?: string;

    order_id: string;

    prefill?: {

        name?: string;

        email?: string;

        contact?: string;

    };

    notes?: {

        [key: string]: string;

    };

    theme?: {

        color?: string;

    };

    handler: (
        response: RazorpayPaymentResponse
    ) => void;

}


interface RazorpayInstance {

    open: () => void;

    on: (
        event: string,
        callback: (
            response: RazorpayPaymentFailedResponse
        ) => void
    ) => void;

}


declare class Razorpay {

    constructor(
        options: RazorpayOptions
    );

    open(): void;

    on(
        event: string,
        callback: (
            response: RazorpayPaymentFailedResponse
        ) => void
    ): void;

}