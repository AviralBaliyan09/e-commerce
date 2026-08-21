import express from "express";

import paymentController
    from "../controllers/paymentController";

import isAuthenticated
    from "../middleware/authMiddleware";


const router =
    express.Router();


// ==================================================
// CREATE PAYMENT ORDER
// ==================================================

router.post(

    "/api/payment/create-order",

    isAuthenticated,

    paymentController.createPaymentOrder

);


// ==================================================
// VERIFY PAYMENT
// ==================================================

router.post(

    "/api/payment/verify",

    isAuthenticated,

    paymentController.verifyPayment

);


export default router;