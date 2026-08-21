import { AppDataSource } from "../db/data-source";

import { Cart } from "../entities/Cart";
import { User } from "../entities/User";
import { Product } from "../entities/Product";


const cartRepository =
    AppDataSource.getRepository(Cart);


// ==================================================
// ADD TO CART
// ==================================================

const addToCart = async (
    userId: number,
    product: Product
): Promise<Cart> => {

    // Check whether this product already exists
    // in the current user's cart

    const existing =
        await cartRepository.findOne({

            where: {

                user: {
                    id: userId,
                },

                product: {
                    id: product.id,
                },

            },

        });


    // ==================================================
    // PRODUCT ALREADY IN CART
    // ==================================================

    if (existing) {

        existing.quantity += 1;


        return await cartRepository.save(
            existing
        );

    }


    // ==================================================
    // CREATE NEW CART ITEM
    // ==================================================

    const cart =
        cartRepository.create({

            user: {
                id: userId,
            } as User,

            product,

            quantity: 1,

        });


    return await cartRepository.save(
        cart
    );

};


// ==================================================
// GET CURRENT USER CART
// ==================================================

const getUserCart = async (
    userId: number
): Promise<Cart[]> => {

    return await cartRepository.find({

        where: {

            user: {
                id: userId,
            },

        },

        relations: {

            user: true,

            product: true,

        },

        order: {

            id: "DESC",

        },

    });

};


// ==================================================
// FIND CART ITEM FOR CURRENT USER
// ==================================================

const findUserCartItem = async (
    cartId: number,
    userId: number
): Promise<Cart | null> => {

    return await cartRepository.findOne({

        where: {

            id: cartId,

            user: {
                id: userId,
            },

        },

        relations: {

            user: true,

            product: true,

        },

    });

};


// ==================================================
// UPDATE CART QUANTITY
// ==================================================

const updateQuantity = async (
    cartId: number,
    userId: number,
    quantity: number
): Promise<Cart | null> => {

    const cartItem =
        await findUserCartItem(
            cartId,
            userId
        );


    // Cart item doesn't exist
    // or doesn't belong to this user

    if (!cartItem) {

        return null;

    }


    // ==================================================
    // REMOVE WHEN QUANTITY IS 0 OR LESS
    // ==================================================

    if (quantity <= 0) {

        await cartRepository.delete({

            id: cartId,

        });


        return null;

    }


    // ==================================================
    // UPDATE QUANTITY
    // ==================================================

    cartItem.quantity =
        quantity;


    return await cartRepository.save(
        cartItem
    );

};


// ==================================================
// REMOVE CART ITEM
// ==================================================

const removeCartItem = async (
    cartId: number,
    userId: number
): Promise<boolean> => {

    // First verify that this cart item
    // belongs to the current user

    const cartItem =
        await findUserCartItem(
            cartId,
            userId
        );


    if (!cartItem) {

        return false;

    }


    await cartRepository.delete({

        id: cartId,

    });


    return true;

};


// ==================================================
// CLEAR CURRENT USER CART
// ==================================================

const clearUserCart = async (
    userId: number
): Promise<void> => {

    await cartRepository.delete({

        user: {

            id: userId,

        },

    });

};


// ==================================================
// EXPORT
// ==================================================

export default {

    addToCart,

    getUserCart,

    findUserCartItem,

    updateQuantity,

    removeCartItem,

    clearUserCart,

};