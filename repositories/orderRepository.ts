import { AppDataSource } from "../db/data-source";

import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Cart } from "../entities/Cart";
import { User } from "../entities/User";


// ==================================================
// REPOSITORY
// ==================================================

const orderRepository =
    AppDataSource.getRepository(Order);


// ==================================================
// CREATE PENDING ORDER FROM CART
// ==================================================

const createOrderFromCart = async (
    userId: number,
    shippingAddress: string
): Promise<Order> => {

    return await AppDataSource.transaction(
        async (manager) => {

            // ==================================================
            // GET CART
            // ==================================================

            const cartItems =
                await manager.find(
                    Cart,
                    {

                        where: {
                            user: {
                                id: userId,
                            },
                        },

                        relations: {
                            product: true,
                        },

                    }
                );


            // ==================================================
            // EMPTY CART
            // ==================================================

            if (
                cartItems.length === 0
            ) {

                throw new Error(
                    "Cart is empty"
                );

            }


            // ==================================================
            // VALIDATE CART
            // ==================================================

            let totalAmount = 0;


            for (
                const item of cartItems
            ) {

                if (!item.product) {

                    throw new Error(
                        "Product not found in cart"
                    );

                }


                // ==============================================
                // STOCK CHECK
                // ==============================================

                if (
                    item.quantity >
                    item.product.stock
                ) {

                    throw new Error(
                        `${item.product.name} does not have enough stock`
                    );

                }


                // ==============================================
                // PRICE
                // ==============================================

                const price =
                    Number(
                        item.product.price
                    );


                if (
                    !Number.isFinite(price) ||
                    price < 0
                ) {

                    throw new Error(
                        `Invalid price for ${item.product.name}`
                    );

                }


                totalAmount +=
                    price *
                    item.quantity;

            }


            // ==================================================
            // ROUND TOTAL
            // ==================================================

            totalAmount =
                Number(
                    totalAmount.toFixed(2)
                );


            if (
                !Number.isFinite(totalAmount) ||
                totalAmount <= 0
            ) {

                throw new Error(
                    "Invalid order total"
                );

            }


            // ==================================================
            // CREATE DB ORDER
            // ==================================================

            const order =
                manager.create(
                    Order,
                    {

                        user: {
                            id: userId,
                        } as User,

                        totalAmount,

                        status:
                            "pending",

                        paymentStatus:
                            "pending",

                        shippingAddress:
                            shippingAddress.trim(),

                        razorpayOrderId:
                            null,

                        razorpayPaymentId:
                            null,

                        razorpaySignature:
                            null,

                    }
                );


            const savedOrder =
                await manager.save(
                    Order,
                    order
                );


            // ==================================================
            // CREATE ORDER ITEMS
            // ==================================================

            for (
                const cartItem of cartItems
            ) {

                const product =
                    cartItem.product!;


                const orderItem =
                    manager.create(
                        OrderItem,
                        {

                            order:
                                savedOrder,

                            product,

                            productName:
                                product.name,

                            price:
                                Number(
                                    product.price
                                ),

                            quantity:
                                cartItem.quantity,

                        }
                    );


                await manager.save(
                    OrderItem,
                    orderItem
                );

            }


            // ==================================================
            // LOAD COMPLETE ORDER
            // ==================================================

            const completeOrder =
                await manager.findOne(
                    Order,
                    {

                        where: {
                            id:
                                savedOrder.id,
                        },

                        relations: {

                            user: true,

                            items: {

                                product: true,

                            },

                        },

                    }
                );


            if (!completeOrder) {

                throw new Error(
                    "Failed to create order"
                );

            }


            return completeOrder;

        }
    );

};


// ==================================================
// ATTACH RAZORPAY ORDER ID
// ==================================================

const attachRazorpayOrderId = async (
    orderId: number,
    userId: number,
    razorpayOrderId: string
): Promise<Order | null> => {

    const order =
        await orderRepository.findOne({

            where: {

                id:
                    orderId,

                user: {
                    id:
                        userId,
                },

            },

        });


    if (!order) {

        return null;

    }


    if (
        order.paymentStatus ===
        "paid"
    ) {

        throw new Error(
            "Order is already paid"
        );

    }


    order.razorpayOrderId =
        razorpayOrderId;


    await orderRepository.save(
        order
    );


    return order;

};


// ==================================================
// GET ORDER BY RAZORPAY ORDER ID
// ==================================================

const getOrderByRazorpayOrderId = async (
    razorpayOrderId: string,
    userId: number
): Promise<Order | null> => {

    return await orderRepository.findOne({

        where: {

            razorpayOrderId,

            user: {
                id:
                    userId,
            },

        },

        relations: {

            user: true,

            items: {

                product: true,

            },

        },

    });

};


// ==================================================
// COMPLETE PAID ORDER
// ==================================================

const completePaidOrder = async (
    orderId: number,
    userId: number,
    razorpayPaymentId: string,
    razorpaySignature: string
): Promise<Order> => {

    return await AppDataSource.transaction(
        async (manager) => {

            // ==================================================
            // GET ORDER
            // ==================================================

            const order =
                await manager.findOne(
                    Order,
                    {

                        where: {

                            id:
                                orderId,

                            user: {
                                id:
                                    userId,
                            },

                        },

                        relations: {

                            user: true,

                            items: {

                                product: true,

                            },

                        },

                    }
                );


            if (!order) {

                throw new Error(
                    "Order not found"
                );

            }


            // ==================================================
            // ALREADY PAID
            // ==================================================

            if (
                order.paymentStatus ===
                "paid"
            ) {

                return order;

            }


            // ==================================================
            // RAZORPAY ORDER CHECK
            // ==================================================

            if (
                !order.razorpayOrderId
            ) {

                throw new Error(
                    "Razorpay order is not linked"
                );

            }


            // ==================================================
            // STOCK CHECK AGAIN
            // ==================================================
            //
            // Stock may have changed while
            // customer was on Razorpay Checkout.
            //

            for (
                const item of order.items
            ) {

                if (!item.product) {

                    throw new Error(
                        `Product not found for order item ${item.id}`
                    );

                }


                if (
                    item.quantity >
                    item.product.stock
                ) {

                    throw new Error(
                        `${item.product.name} is no longer available in the requested quantity`
                    );

                }

            }


            // ==================================================
            // REDUCE STOCK
            // ==================================================

           for (
            const item of order.items
        ) {

        const product =
        item.product;

    if (!product) {

        throw new Error(
            `Product not found for order item ${item.id}`
        );

    }

    product.stock -=
        item.quantity;

    await manager.save(
        product
        );

        }


            // ==================================================
            // UPDATE PAYMENT DETAILS
            // ==================================================

            order.razorpayPaymentId =
                razorpayPaymentId;


            order.razorpaySignature =
                razorpaySignature;


            order.paymentStatus =
                "paid";


            // ==================================================
            // UPDATE ORDER STATUS
            // ==================================================

            order.status =
                "processing";


            await manager.save(
                Order,
                order
            );


            // ==================================================
            // CLEAR CART
            // ==================================================

            await manager.delete(
                Cart,
                {

                    user: {
                        id:
                            userId,
                    },

                }
            );


            // ==================================================
            // RETURN UPDATED ORDER
            // ==================================================

            const completeOrder =
                await manager.findOne(
                    Order,
                    {

                        where: {

                            id:
                                order.id,

                        },

                        relations: {

                            user: true,

                            items: {

                                product: true,

                            },

                        },

                    }
                );


            if (!completeOrder) {

                throw new Error(
                    "Failed to load completed order"
                );

            }


            return completeOrder;

        }
    );

};


// ==================================================
// GET USER ORDERS
// ==================================================

const getUserOrders = async (
    userId: number
): Promise<Order[]> => {

    return await orderRepository.find({

        where: {

            user: {
                id:
                    userId,
            },

        },

        relations: {

            user: true,

            items: {

                product: true,

            },

        },

        order: {

            createdAt:
                "DESC",

        },

    });

};


// ==================================================
// GET SINGLE USER ORDER
// ==================================================

const getUserOrderById = async (
    orderId: number,
    userId: number
): Promise<Order | null> => {

    return await orderRepository.findOne({

        where: {

            id:
                orderId,

            user: {
                id:
                    userId,
            },

        },

        relations: {

            user: true,

            items: {

                product: true,

            },

        },

    });

};


// ==================================================
// DELETE USER ORDER
// ==================================================

const deleteUserOrder = async (
    orderId: number,
    userId: number
): Promise<boolean> => {

    return await AppDataSource.transaction(
        async (manager) => {

            const order =
                await manager.findOne(
                    Order,
                    {

                        where: {

                            id:
                                orderId,

                            user: {
                                id:
                                    userId,
                            },

                        },

                    }
                );


            if (!order) {

                return false;

            }


            // ==================================================
            // DON'T DELETE PAID ORDERS
            // ==================================================

            if (
                order.paymentStatus ===
                "paid"
            ) {

                throw new Error(
                    "Paid orders cannot be deleted"
                );

            }


            await manager.delete(
                Order,
                {
                    id:
                        orderId,
                }
            );


            return true;

        }
    );

};


// ==================================================
// ADMIN - GET ALL ORDERS
// ==================================================

const getAllOrders = async (): Promise<Order[]> => {

    return await orderRepository.find({

        relations: {

            user: true,

            items: {

                product: true,

            },

        },

        order: {

            createdAt:
                "DESC",

        },

    });

};


// ==================================================
// ADMIN - UPDATE ORDER STATUS
// ==================================================

const updateOrderStatus = async (
    orderId: number,
    status: string
): Promise<Order | null> => {

    const allowedStatuses = [

        "pending",

        "processing",

        "shipped",

        "delivered",

        "cancelled",

    ];


    const normalizedStatus =
        status.toLowerCase();


    if (
        !allowedStatuses.includes(
            normalizedStatus
        )
    ) {

        throw new Error(
            "Invalid order status"
        );

    }


    const order =
        await orderRepository.findOne({

            where: {
                id:
                    orderId,
            },

        });


    if (!order) {

        return null;

    }


    order.status =
        normalizedStatus;


    await orderRepository.save(
        order
    );


    return await orderRepository.findOne({

        where: {
            id:
                orderId,
        },

        relations: {

            user: true,

            items: {

                product: true,

            },

        },

    });

};


// ==================================================
// EXPORT
// ==================================================

export default {

    createOrderFromCart,

    attachRazorpayOrderId,

    getOrderByRazorpayOrderId,

    completePaidOrder,

    getUserOrders,

    getUserOrderById,

    deleteUserOrder,

    getAllOrders,

    updateOrderStatus,

};