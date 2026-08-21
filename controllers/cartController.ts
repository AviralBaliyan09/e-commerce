import {
    Request,
    Response,
} from "express";

import cartRepository from "../repositories/cartRepository";
import productRepository from "../repositories/productRepository";


// ==================================================
// ADD TO CART - SERVER
// ==================================================

const addToCart = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId = req.session.user?.id;


        if (!userId) {

            req.flash(
                "error",
                "Please login first"
            );

            res.redirect("/login");

            return;
        }


        const productId =
            Number(req.params.id);


        if (Number.isNaN(productId)) {

            req.flash(
                "error",
                "Invalid product"
            );

            res.redirect("/products");

            return;
        }


        const product =
            await productRepository.findProductById(
                productId
            );


        if (!product) {

            req.flash(
                "error",
                "Product not found"
            );

            res.redirect("/products");

            return;
        }


        if (product.stock <= 0) {

            req.flash(
                "error",
                "Product is out of stock"
            );

            res.redirect("/products");

            return;
        }


        const user = {
            id: userId,
        } as any;


        await cartRepository.addToCart(
            user,
            product
        );


        req.flash(
            "success",
            "Product added to cart"
        );


        res.redirect("/products");

    }
    catch (error: unknown) {

        console.error(
            "Add to cart error:",
            error
        );


        req.flash(
            "error",
            "Unable to add product to cart"
        );


        res.redirect("/products");

    }

};


// ==================================================
// SHOW CART - SERVER
// ==================================================

const showCart = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.redirect("/login");

            return;
        }


        const cart =
            await cartRepository.getUserCart(
                userId
            );


        res.render(
            "cart",
            {
                cart,
                user: req.session.user,
            }
        );

    }
    catch (error: unknown) {

        console.error(
            "Show cart error:",
            error
        );


        res.status(500).send(
            "Unable to load cart"
        );

    }

};


// ==================================================
// UPDATE CART QUANTITY - SERVER
// ==================================================

const updateCartQuantity = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.redirect("/login");

            return;
        }


        const cartId =
            Number(req.params.id);


        if (Number.isNaN(cartId)) {

            req.flash(
                "error",
                "Invalid cart item"
            );

            res.redirect("/cart");

            return;
        }


        const action =
            req.body.action;


        const item =
            await cartRepository.findUserCartItem(
                cartId,
                userId
            );


        if (!item) {

            req.flash(
                "error",
                "Cart item not found"
            );

            res.redirect("/cart");

            return;
        }


        let quantity =
            item.quantity;


        if (action === "increase") {

            quantity += 1;

        }


        if (action === "decrease") {

            quantity -= 1;

        }


        await cartRepository.updateQuantity(
            cartId,
            userId,
            quantity
        );


        res.redirect("/cart");

    }
    catch (error: unknown) {

        console.error(
            "Update cart error:",
            error
        );


        req.flash(
            "error",
            "Unable to update cart"
        );


        res.redirect("/cart");

    }

};


// ==================================================
// REMOVE CART ITEM - SERVER
// ==================================================

const removeCartItem = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.redirect("/login");

            return;
        }


        const cartId =
            Number(req.params.id);


        if (Number.isNaN(cartId)) {

            req.flash(
                "error",
                "Invalid cart item"
            );

            res.redirect("/cart");

            return;
        }


        const removed =
            await cartRepository.removeCartItem(
                cartId,
                userId
            );


        if (!removed) {

            req.flash(
                "error",
                "Cart item not found"
            );

            res.redirect("/cart");

            return;
        }


        req.flash(
            "success",
            "Item removed from cart"
        );


        res.redirect("/cart");

    }
    catch (error: unknown) {

        console.error(
            "Remove cart item error:",
            error
        );


        req.flash(
            "error",
            "Unable to remove item"
        );


        res.redirect("/cart");

    }

};


// ==================================================
// CLEAR CART - SERVER
// ==================================================

const clearCart = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.redirect("/login");

            return;
        }


        await cartRepository.clearUserCart(
            userId
        );


        req.flash(
            "success",
            "Cart cleared successfully"
        );


        res.redirect("/cart");

    }
    catch (error: unknown) {

        console.error(
            "Clear cart error:",
            error
        );


        req.flash(
            "error",
            "Unable to clear cart"
        );


        res.redirect("/cart");

    }

};


// ==================================================
// API - GET USER CART
// ==================================================

const getCartApi = async (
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


        const cart =
            await cartRepository.getUserCart(
                userId
            );


        const safeCart =
            cart.map(item => ({

                id: item.id,

                quantity: item.quantity,

                product: {

                    id:
                        item.product.id,

                    name:
                        item.product.name,

                    price:
                        item.product.price,

                    description:
                        item.product.description,

                    stock:
                        item.product.stock,

                    image_url:
                        item.product.image_url,

                },

            }));


        res.json(safeCart);

    }
    catch (error: unknown) {

        console.error(
            "Get cart API error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to load cart",

        });

    }

};


// ==================================================
// API - ADD TO CART
// ==================================================

const addToCartApi = async (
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
            Number(req.params.id);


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


        if (product.stock <= 0) {

            res.status(400).json({

                message:
                    "Product is out of stock",

            });

            return;
        }


        const cartItem =
            await cartRepository.addToCart(
                userId,
                product
            );

        res.status(201).json({

            message:
                "Product added to cart",

            cartItem: {

                id:
                    cartItem.id,

                quantity:
                    cartItem.quantity,

                product: {

                    id:
                        product.id,

                    name:
                        product.name,

                    price:
                        product.price,

                    description:
                        product.description,

                    stock:
                        product.stock,

                    image_url:
                        product.image_url,

                },

            },

        });

    }
    catch (error: unknown) {

        console.error(
            "Add cart API error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to add product to cart",

        });

    }

};


// ==================================================
// API - UPDATE CART
// ==================================================

const updateCartApi = async (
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


        const cartId =
            Number(req.params.id);


        const quantity =
            Number(req.body.quantity);


        if (
            Number.isNaN(cartId) ||
            Number.isNaN(quantity)
        ) {

            res.status(400).json({

                message:
                    "Invalid cart data",

            });

            return;
        }


        const item =
            await cartRepository.findUserCartItem(
                cartId,
                userId
            );


        if (!item) {

            res.status(404).json({

                message:
                    "Cart item not found",

            });

            return;
        }


        if (quantity <= 0) {

            await cartRepository.removeCartItem(
                cartId,
                userId
            );


            res.json({

                message:
                    "Cart item removed",

            });

            return;
        }


        const updated =
            await cartRepository.updateQuantity(
                cartId,
                userId,
                quantity
            );


        res.json({

            message:
                "Cart updated successfully",

            cartItem:
                updated,

        });

    }
    catch (error: unknown) {

        console.error(
            "Update cart API error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to update cart",

        });

    }

};


// ==================================================
// API - REMOVE CART ITEM
// ==================================================

const removeCartItemApi = async (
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


        const cartId =
            Number(req.params.id);


        if (Number.isNaN(cartId)) {

            res.status(400).json({

                message:
                    "Invalid cart item",

            });

            return;
        }


        const removed =
            await cartRepository.removeCartItem(
                cartId,
                userId
            );


        if (!removed) {

            res.status(404).json({

                message:
                    "Cart item not found",

            });

            return;
        }


        res.json({

            message:
                "Item removed from cart",

        });

    }
    catch (error: unknown) {

        console.error(
            "Remove cart API error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to remove item",

        });

    }

};


// ==================================================
// API - CLEAR CART
// ==================================================

const clearCartApi = async (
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


        await cartRepository.clearUserCart(
            userId
        );


        res.json({

            message:
                "Cart cleared successfully",

        });

    }
    catch (error: unknown) {

        console.error(
            "Clear cart API error:",
            error
        );


        res.status(500).json({

            message:
                "Unable to clear cart",

        });

    }

};


// ==================================================
// EXPORT
// ==================================================

export default {

    addToCart,

    showCart,

    updateCartQuantity,

    removeCartItem,

    clearCart,

    getCartApi,

    addToCartApi,

    updateCartApi,

    removeCartItemApi,

    clearCartApi,

};