import express from "express";

import cartController from "../controllers/cartController";

import isAuthenticated from "../middleware/authMiddleware";


const router = express.Router();



router.get(
    "/cart",
    isAuthenticated,
    cartController.showCart
);



router.post(
    "/cart/add/:id",
    isAuthenticated,
    cartController.addToCart
);

router.post(
    "/cart/update/:id",
    isAuthenticated,
    cartController.updateCartQuantity
);

router.post(
    "/cart/remove/:id",
    isAuthenticated,
    cartController.removeCartItem
);



export default router;