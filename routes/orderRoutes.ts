import express from "express";

import orderController from "../controllers/orderController";

import isAuthenticated from "../middleware/authMiddleware";


const router =
    express.Router();


// ==================================================
// CREATE ORDER
// ==================================================

router.post(
    "/api/orders",
    isAuthenticated,
    orderController.createOrder
);


// ==================================================
// GET MY ORDERS
// ==================================================

router.get(
    "/api/orders",
    isAuthenticated,
    orderController.getMyOrders
);


// ==================================================
// GET SINGLE ORDER
// ==================================================

router.get(
    "/api/orders/:id",
    isAuthenticated,
    orderController.getMyOrderById
);

// ==================================================
// GET ALL ORDERS - ADMIN
// ==================================================

router.get(

    "/api/admin/orders",

    isAuthenticated,

    orderController.getAllOrders

);

// ==================================================
// DELETE MY ORDER
// ==================================================

router.delete(
    "/api/orders/:id",
    isAuthenticated,
    orderController.deleteMyOrder
);



// ==================================================
// EXPORT
// ==================================================

export default router;