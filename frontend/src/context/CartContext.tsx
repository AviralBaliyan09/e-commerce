import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import type { ReactNode } from "react";

import {
    fetchCart,
    addProductToCart,
    updateCartQuantity,
    removeProductFromCart,
    type CartItem,
} from "../api/cartApi";

import type { Product } from "../api/productApi";

import { useAuth } from "./AuthContext";


// ==================================================
// CONTEXT TYPE
// ==================================================

interface CartContextType {

    cart: CartItem[];

    loading: boolean;

    // Cart count for header notification
    cartCount: number;

    addToCart: (
        product: Product
    ) => Promise<void>;

    removeFromCart: (
        productId: number
    ) => Promise<void>;

    increaseQuantity: (
        productId: number
    ) => Promise<void>;

    decreaseQuantity: (
        productId: number
    ) => Promise<void>;

    totalPrice: number;

    refreshCart: () => Promise<void>;

    // Cart notification
    cartNotification: string | null;

    clearCartNotification: () => void;

}


// ==================================================
// CREATE CONTEXT
// ==================================================

const CartContext =
    createContext<CartContextType | null>(null);


// ==================================================
// PROVIDER
// ==================================================

export const CartProvider = ({
    children,
}: {
    children: ReactNode;
}) => {

    const {
        user,
        loading: authLoading,
    } = useAuth();


    // ==================================================
    // CART STATE
    // ==================================================

    const [
        cart,
        setCart,
    ] = useState<CartItem[]>([]);


    // ==================================================
    // LOADING STATE
    // ==================================================

    const [
        loading,
        setLoading,
    ] = useState(false);


    // ==================================================
    // NOTIFICATION STATE
    // ==================================================

    const [
        cartNotification,
        setCartNotification,
    ] = useState<string | null>(null);


    // ==================================================
    // NOTIFICATION TIMER
    // ==================================================

    const notificationTimer =
        useRef<number | null>(null);


    // ==================================================
    // SHOW NOTIFICATION
    // ==================================================

    const showCartNotification = (
        message: string
    ) => {

        // Clear previous timer
        if (
            notificationTimer.current !== null
        ) {

            window.clearTimeout(
                notificationTimer.current
            );

        }


        // Show new notification
        setCartNotification(
            message
        );


        // Hide after 2.5 seconds
        notificationTimer.current =
            window.setTimeout(() => {

                setCartNotification(null);

                notificationTimer.current =
                    null;

            }, 2500);

    };


    // ==================================================
    // CLEAR NOTIFICATION
    // ==================================================

    const clearCartNotification = () => {

        if (
            notificationTimer.current !== null
        ) {

            window.clearTimeout(
                notificationTimer.current
            );

            notificationTimer.current =
                null;

        }


        setCartNotification(null);

    };


    // ==================================================
    // CLEANUP NOTIFICATION TIMER
    // ==================================================

    useEffect(() => {

        return () => {

            if (
                notificationTimer.current !== null
            ) {

                window.clearTimeout(
                    notificationTimer.current
                );

            }

        };

    }, []);


    // ==================================================
    // LOAD CURRENT USER CART
    // ==================================================

    const refreshCart = async () => {

        // ----------------------------------------------
        // USER LOGGED OUT
        // ----------------------------------------------

        if (!user) {

            setCart([]);

            setLoading(false);

            return;

        }


        try {

            setLoading(true);


            const data =
                await fetchCart();


            setCart(data);

        }
        catch (error) {

            console.error(
                "Failed to load cart:",
                error
            );

            setCart([]);

        }
        finally {

            setLoading(false);

        }

    };


    // ==================================================
    // LOAD CART WHEN USER CHANGES
    // ==================================================

    useEffect(() => {

        // Auth still checking
        if (authLoading) {

            return;

        }


        // User logged out
        if (!user) {

            setCart([]);

            setLoading(false);

            clearCartNotification();

            return;

        }


        // User logged in
        refreshCart();

    }, [
        user,
        authLoading,
    ]);


    // ==================================================
    // CART COUNT
    // ==================================================

    const cartCount =
        useMemo(() => {

            return cart.reduce(
                (
                    total,
                    item
                ) => {

                    return (
                        total +
                        Number(item.quantity)
                    );

                },
                0
            );

        }, [
            cart,
        ]);


    // ==================================================
    // ADD TO CART
    // ==================================================

    const addToCart = async (
        product: Product
    ) => {

        // ----------------------------------------------
        // LOGIN CHECK
        // ----------------------------------------------

        if (!user) {

            showCartNotification(
                "Please login to add items to cart."
            );

            return;

        }


        try {

            // ------------------------------------------
            // STOCK
            // ------------------------------------------

            const stock =
                Number(product.stock);


            if (
                !Number.isFinite(stock) ||
                stock <= 0
            ) {

                showCartNotification(
                    "This product is out of stock."
                );

                return;

            }


            // ------------------------------------------
            // EXISTING CART ITEM
            // ------------------------------------------

            const existingItem =
                cart.find(
                    (item) =>
                        item.product.id ===
                        product.id
                );


            const currentQuantity =
                existingItem
                    ? Number(existingItem.quantity)
                    : 0;


            // ------------------------------------------
            // STOCK LIMIT
            // ------------------------------------------

            if (
                currentQuantity >= stock
            ) {

                showCartNotification(
                    `Maximum stock reached. Only ${stock} available.`
                );

                return;

            }


            // ------------------------------------------
            // ADD PRODUCT
            // ------------------------------------------

            await addProductToCart(
                product.id
            );


            // ------------------------------------------
            // REFRESH CART
            // ------------------------------------------

            await refreshCart();


            // ------------------------------------------
            // SUCCESS
            // ------------------------------------------

            showCartNotification(
                `${product.name} added to cart 🛒`
            );

        }
        catch (error) {

            console.error(
                "Failed to add product:",
                error
            );


            const apiMessage =
                (
                    error as {
                        response?: {
                            data?: {
                                message?: string;
                            };
                        };
                    }
                )
                    ?.response
                    ?.data
                    ?.message;


            showCartNotification(
                apiMessage ||
                "Failed to add product to cart."
            );

        }

    };


    // ==================================================
    // REMOVE FROM CART
    // ==================================================

    const removeFromCart = async (
        productId: number
    ) => {

        if (!user) {

            return;

        }


        try {

            const item =
                cart.find(
                    (item) =>
                        item.product.id ===
                        productId
                );


            if (!item) {

                return;

            }


            await removeProductFromCart(
                item.id
            );


            await refreshCart();

        }
        catch (error) {

            console.error(
                "Failed to remove cart item:",
                error
            );

        }

    };


    // ==================================================
    // INCREASE QUANTITY
    // ==================================================

    const increaseQuantity = async (
        productId: number
    ) => {

        if (!user) {

            return;

        }


        try {

            const item =
                cart.find(
                    (item) =>
                        item.product.id ===
                        productId
                );


            if (!item) {

                return;

            }


            // ------------------------------------------
            // STOCK
            // ------------------------------------------

            const stock =
                Number(item.product.stock);


            if (
                !Number.isFinite(stock) ||
                stock <= 0
            ) {

                showCartNotification(
                    "This product is out of stock."
                );

                return;

            }


            // ------------------------------------------
            // MAX STOCK
            // ------------------------------------------

            if (
                Number(item.quantity) >= stock
            ) {

                showCartNotification(
                    `Maximum stock reached. Only ${stock} available.`
                );

                return;

            }


            // ------------------------------------------
            // NEW QUANTITY
            // ------------------------------------------

            const newQuantity =
                Number(item.quantity) + 1;


            await updateCartQuantity(
                item.id,
                newQuantity
            );


            await refreshCart();

        }
        catch (error) {

            console.error(
                "Failed to increase quantity:",
                error
            );

        }

    };


    // ==================================================
    // DECREASE QUANTITY
    // ==================================================

    const decreaseQuantity = async (
        productId: number
    ) => {

        if (!user) {

            return;

        }


        try {

            const item =
                cart.find(
                    (item) =>
                        item.product.id ===
                        productId
                );


            if (!item) {

                return;

            }


            // ------------------------------------------
            // DON'T GO BELOW 1
            // ------------------------------------------

            if (
                Number(item.quantity) <= 1
            ) {

                return;

            }


            const newQuantity =
                Number(item.quantity) - 1;


            await updateCartQuantity(
                item.id,
                newQuantity
            );


            await refreshCart();

        }
        catch (error) {

            console.error(
                "Failed to decrease quantity:",
                error
            );

        }

    };


    // ==================================================
    // TOTAL PRICE
    // ==================================================

    const totalPrice =
        useMemo(() => {

            return cart.reduce(
                (
                    total,
                    item
                ) => {

                    return (
                        total +
                        Number(
                            item.product.price
                        ) *
                        Number(item.quantity)
                    );

                },
                0
            );

        }, [
            cart,
        ]);


    // ==================================================
    // PROVIDER
    // ==================================================

    return (

        <CartContext.Provider
            value={{

                cart,

                loading,

                cartCount,

                addToCart,

                removeFromCart,

                increaseQuantity,

                decreaseQuantity,

                totalPrice,

                refreshCart,

                cartNotification,

                clearCartNotification,

            }}
        >

            {children}

        </CartContext.Provider>

    );

};


// ==================================================
// HOOK
// ==================================================

export const useCart = () => {

    const context =
        useContext(CartContext);


    if (!context) {

        throw new Error(
            "useCart must be used inside CartProvider"
        );

    }


    return context;

};