import axios from "axios";

import type { Product } from "./productApi";


export interface CartItem {

    id: number;

    quantity: number;

    product: Product;

}


// ==================================================
// GET CART
// ==================================================

export const fetchCart =
    async (): Promise<CartItem[]> => {

        const response =
            await axios.get<CartItem[]>(
                "/api/cart"
            );

        return response.data;

    };


// ==================================================
// ADD TO CART
// ==================================================

export const addProductToCart =
    async (
        productId: number
    ) => {

        const response =
            await axios.post(
                `/api/cart/add/${productId}`
            );

        return response.data;

    };


// ==================================================
// UPDATE QUANTITY
// ==================================================

export const updateCartQuantity =
    async (
        cartId: number,
        quantity: number
    ) => {

        const response =
            await axios.put(
                `/api/cart/${cartId}`,
                {
                    quantity,
                }
            );

        return response.data;

    };


// ==================================================
// REMOVE FROM CART
// ==================================================

export const removeProductFromCart =
    async (
        cartId: number
    ) => {

        const response =
            await axios.delete(
                `/api/cart/${cartId}`
            );

        return response.data;

    };