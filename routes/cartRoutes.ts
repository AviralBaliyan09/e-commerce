import express from "express";

import cartController from "../controllers/cartController";

import isAuthenticated from "../middleware/authMiddleware";


const router = express.Router();


// ==================================================
// REACT CART API
// ==================================================


// Get Current User Cart

router.get(
    "/api/cart",
    isAuthenticated,
    cartController.getCartApi
);


// Add Product To Cart

router.post(
    "/api/cart/add/:id",
    isAuthenticated,
    cartController.addToCartApi
);


// Update Cart Quantity

router.put(
    "/api/cart/:id",
    isAuthenticated,
    cartController.updateCartApi
);


// Remove Cart Item

router.delete(
    "/api/cart/:id",
    isAuthenticated,
    cartController.removeCartItemApi
);


// Clear Entire Cart

router.delete(
    "/api/cart",
    isAuthenticated,
    cartController.clearCartApi
);


// ==================================================
// OLD SERVER-RENDERED CART
// ==================================================


// Show Cart

router.get(
    "/cart",
    isAuthenticated,
    cartController.showCart
);


// Add Product

router.post(
    "/cart/add/:id",
    isAuthenticated,
    cartController.addToCart
);


// Update Quantity

router.post(
    "/cart/update/:id",
    isAuthenticated,
    cartController.updateCartQuantity
);


// Remove Product

router.post(
    "/cart/remove/:id",
    isAuthenticated,
    cartController.removeCartItem
);


// ==================================================
// EXPORT
// ==================================================

export default router;