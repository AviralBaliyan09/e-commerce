import {
    Request,
    Response,
} from "express";

import orderRepository from "../repositories/orderRepository";


// ==================================================
// CREATE ORDER
// ==================================================

const createOrder = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({
                message: "Please login first",
            });

            return;

        }


        const {
            shippingAddress,
        } = req.body;


        if (
            !shippingAddress ||
            typeof shippingAddress !== "string" ||
            !shippingAddress.trim()
        ) {

            res.status(400).json({
                message: "Shipping address is required",
            });

            return;

        }


        const order =
            await orderRepository.createOrderFromCart(
                userId,
                shippingAddress.trim()
            );


        res.status(201).json({

            message:
                "Order placed successfully",

            order,

        });

    }
    catch (error: unknown) {

        console.error(
            "Create order error:",
            error
        );


        const message =
            error instanceof Error
                ? error.message
                : "Unable to create order";


        res.status(400).json({
            message,
        });

    }

};


// ==================================================
// GET MY ORDERS
// ==================================================

const getMyOrders = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({
                message: "Please login first",
            });

            return;

        }


        const orders =
            await orderRepository.getUserOrders(
                userId
            );


        res.json({
            orders,
        });

    }
    catch (error: unknown) {

        console.error(
            "Get orders error:",
            error
        );


        res.status(500).json({
            message: "Unable to load orders",
        });

    }

};


// ==================================================
// GET SINGLE ORDER
// ==================================================

const getMyOrderById = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({
                message: "Please login first",
            });

            return;

        }


        const orderId =
            Number(req.params.id);


        if (
            !req.params.id ||
            Number.isNaN(orderId)
        ) {

            res.status(400).json({
                message: "Invalid order ID",
            });

            return;

        }


        const order =
            await orderRepository.getUserOrderById(
                orderId,
                userId
            );


        if (!order) {

            res.status(404).json({
                message: "Order not found",
            });

            return;

        }


        res.json({
            order,
        });

    }
    catch (error: unknown) {

        console.error(
            "Get order details error:",
            error
        );


        res.status(500).json({
            message: "Unable to load order",
        });

    }

};


// ==================================================
// DELETE MY ORDER
// ==================================================

const deleteMyOrder = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({
                message: "Please login first",
            });

            return;

        }


        const orderId =
            Number(req.params.id);


        if (
            !req.params.id ||
            Number.isNaN(orderId)
        ) {

            res.status(400).json({
                message: "Invalid order ID",
            });

            return;

        }


        const deleted =
            await orderRepository.deleteUserOrder(
                orderId,
                userId
            );


        if (!deleted) {

            res.status(404).json({
                message: "Order not found",
            });

            return;

        }


        res.json({

            message:
                "Order deleted successfully",

        });

    }
    catch (error: unknown) {

        console.error(
            "Delete order error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to delete order",

        });

    }

};

// ==================================================
// GET ALL ORDERS - ADMIN
// ==================================================

const getAllOrders = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const user =
            req.session.user;


        // ==========================================
        // LOGIN CHECK
        // ==========================================

        if (!user) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        // ==========================================
        // ADMIN CHECK
        // ==========================================

        if (user.role !== "admin") {

            res.status(403).json({

                message:
                    "Admin access required",

            });

            return;

        }


        // ==========================================
        // GET ALL ORDERS
        // ==========================================

        const orders =
            await orderRepository.getAllOrders();


        res.json({

            orders,

        });

    }
    catch (error: unknown) {

        console.error(
            "Get all orders error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to load all orders",

        });

    }

};

// ==================================================
// EXPORT
// ==================================================

export default {

    createOrder,

    getMyOrders,

    getMyOrderById,

    deleteMyOrder,

    getAllOrders,

};