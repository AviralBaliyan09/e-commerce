import express from "express";

import wishlistController from "../controllers/wishlistController";

import isAuthenticated from "../middleware/authMiddleware";


const router =
    express.Router();


// ==================================================
// GET MY WISHLIST
// ==================================================

router.get(

    "/api/wishlist",

    isAuthenticated,

    wishlistController.getMyWishlist

);


// ==================================================
// CHECK PRODUCT
// ==================================================

router.get(

    "/api/wishlist/:productId",

    isAuthenticated,

    wishlistController.checkWishlist

);


// ==================================================
// ADD PRODUCT
// ==================================================

router.post(

    "/api/wishlist/:productId",

    isAuthenticated,

    wishlistController.addToWishlist

);


// ==================================================
// REMOVE PRODUCT
// ==================================================

router.delete(

    "/api/wishlist/:productId",

    isAuthenticated,

    wishlistController.removeFromWishlist

);


// ==================================================
// EXPORT
// ==================================================

export default router;