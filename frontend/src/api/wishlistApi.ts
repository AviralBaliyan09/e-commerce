import axios from "axios";

import type { Product } from "./productApi";


// ==================================================
// TYPES
// ==================================================

export interface WishlistItem {
    id: number;
    product: Product;
}

export interface WishlistResponse {
    wishlist: WishlistItem[];
    products: Product[];
}


// ==================================================
// GET MY WISHLIST
// ==================================================

export const fetchWishlist =
    async (): Promise<WishlistResponse> => {

        const response =
            await axios.get<WishlistResponse>(
                "/api/wishlist"
            );

        return response.data;
    };


// ==================================================
// CHECK WISHLIST
// ==================================================

export const checkWishlist =
    async (
        productId: number
    ): Promise<boolean> => {

        const response =
            await axios.get<{ inWishlist: boolean }>(
                `/api/wishlist/${productId}`
            );

        return response.data.inWishlist;
    };


// ==================================================
// ADD TO WISHLIST
// ==================================================

export const addToWishlist =
    async (
        productId: number
    ) => {

        const response =
            await axios.post(
                `/api/wishlist/${productId}`
            );

        return response.data;
    };


// ==================================================
// REMOVE FROM WISHLIST
// ==================================================

export const removeFromWishlist =
    async (
        productId: number
    ) => {

        const response =
            await axios.delete(
                `/api/wishlist/${productId}`
            );

        return response.data;
    };