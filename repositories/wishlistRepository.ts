import { AppDataSource } from "../db/data-source";

import { Wishlist } from "../entities/Wishlist";
import { Product } from "../entities/Product";
import { User } from "../entities/User";


const wishlistRepository =
    AppDataSource.getRepository(Wishlist);


// ==================================================
// GET USER WISHLIST
// ==================================================

const getUserWishlist = async (
    userId: number
): Promise<Wishlist[]> => {

    return await wishlistRepository.find({

        where: {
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
// CHECK PRODUCT IN WISHLIST
// ==================================================

const isProductInWishlist = async (
    userId: number,
    productId: number
): Promise<boolean> => {

    const wishlist =
        await wishlistRepository.findOne({

            where: {

                user: {
                    id: userId,
                },

                product: {
                    id: productId,
                },

            },

        });


    return !!wishlist;

};


// ==================================================
// ADD TO WISHLIST
// ==================================================

const addToWishlist = async (
    userId: number,
    productId: number
): Promise<Wishlist> => {

    const existing =
        await wishlistRepository.findOne({

            where: {

                user: {
                    id: userId,
                },

                product: {
                    id: productId,
                },

            },

        });


    if (existing) {

        return existing;

    }


    const wishlist =
        wishlistRepository.create({

            user: {
                id: userId,
            } as User,

            product: {
                id: productId,
            } as Product,

        });


    return await wishlistRepository.save(
        wishlist
    );

};


// ==================================================
// REMOVE FROM WISHLIST
// ==================================================

const removeFromWishlist = async (
    userId: number,
    productId: number
): Promise<boolean> => {

    const wishlist =
        await wishlistRepository.findOne({

            where: {

                user: {
                    id: userId,
                },

                product: {
                    id: productId,
                },

            },

        });


    if (!wishlist) {

        return false;

    }


    await wishlistRepository.delete(
        wishlist.id
    );


    return true;

};


// ==================================================
// EXPORT
// ==================================================

export default {

    getUserWishlist,

    isProductInWishlist,

    addToWishlist,

    removeFromWishlist,

};