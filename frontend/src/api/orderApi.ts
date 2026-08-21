import axios from "axios";


// ==================================================
// ORDER ITEM
// ==================================================

export interface OrderItem {

    id: number;

    quantity: number;

    price: number;

    product?: {

        id: number;

        name: string;

        image_url?: string | null;

    };

}


// ==================================================
// ORDER
// ==================================================

export interface Order {

    id: number;

    shippingAddress: string;

    totalAmount: number;

    status: string;

    paymentStatus?: string;

    razorpayOrderId?: string | null;

    razorpayPaymentId?: string | null;

    createdAt: string;

    items: OrderItem[];

}


// ==================================================
// CREATE ORDER RESPONSE
// ==================================================

export interface CreateOrderResponse {

    message: string;

    order: Order;

}


// ==================================================
// CREATE ORDER
// ==================================================

export const createOrder = async (
    shippingAddress: string
): Promise<CreateOrderResponse> => {

    const response =
        await axios.post(
            "/api/orders",
            {
                shippingAddress,
            }
        );


    return response.data;

};


// ==================================================
// GET MY ORDERS
// ==================================================

export const fetchOrders = async (): Promise<Order[]> => {

    const response =
        await axios.get(
            "/api/orders"
        );


    return response.data.orders;

};


// ==================================================
// GET SINGLE ORDER
// ==================================================

export const fetchOrderById = async (
    orderId: number
): Promise<Order> => {

    const response =
        await axios.get(
            `/api/orders/${orderId}`
        );


    return response.data.order;

};


// ==================================================
// DELETE ORDER
// ==================================================

export const deleteOrder = async (
    orderId: number
): Promise<void> => {

    await axios.delete(
        `/api/orders/${orderId}`
    );

};


// ==================================================
// ADMIN - GET ALL ORDERS
// ==================================================

export const fetchAllOrders = async (): Promise<Order[]> => {

    const response =
        await axios.get(
            "/api/admin/orders"
        );


    return response.data.orders;

};