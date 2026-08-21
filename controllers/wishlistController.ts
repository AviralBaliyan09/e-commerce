import {
    Request,
    Response,
} from "express";

import wishlistRepository from "../repositories/wishlistRepository";

import productRepository from "../repositories/productRepository";


// ==================================================
// GET MY WISHLIST
// ==================================================

const getMyWishlist = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        const wishlist =
            await wishlistRepository.getUserWishlist(
                userId
            );


        const products =
            wishlist.map(
                item => item.product
            );


        res.json({

            wishlist,

            products,

        });

    }
    catch (error) {

        console.error(
            "Get wishlist error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to load wishlist",

        });

    }

};


// ==================================================
// ADD TO WISHLIST
// ==================================================

const addToWishlist = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        const productId =
            Number(req.params.productId);


        if (Number.isNaN(productId)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const product =
            await productRepository.findProductById(
                productId
            );


        if (!product) {

            res.status(404).json({

                message:
                    "Product not found",

            });

            return;

        }


        const wishlist =
            await wishlistRepository.addToWishlist(

                userId,

                productId

            );


        res.status(201).json({

            message:
                "Product added to wishlist",

            wishlist,

        });

    }
    catch (error) {

        console.error(
            "Add wishlist error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to add product to wishlist",

        });

    }

};


// ==================================================
// REMOVE FROM WISHLIST
// ==================================================

const removeFromWishlist = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        const productId =
            Number(req.params.productId);


        if (Number.isNaN(productId)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const removed =
            await wishlistRepository.removeFromWishlist(

                userId,

                productId

            );


        if (!removed) {

            res.status(404).json({

                message:
                    "Product is not in your wishlist",

            });

            return;

        }


        res.json({

            message:
                "Product removed from wishlist",

        });

    }
    catch (error) {

        console.error(
            "Remove wishlist error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to remove product from wishlist",

        });

    }

};


// ==================================================
// CHECK WISHLIST
// ==================================================

const checkWishlist = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        const productId =
            Number(req.params.productId);


        if (Number.isNaN(productId)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const exists =
            await wishlistRepository.isProductInWishlist(

                userId,

                productId

            );


        res.json({

            inWishlist: exists,

        });

    }
    catch (error) {

        console.error(
            "Check wishlist error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to check wishlist",

        });

    }

};


// ==================================================
// EXPORT
// ==================================================

export default {

    getMyWishlist,

    addToWishlist,

    removeFromWishlist,

    checkWishlist,

};