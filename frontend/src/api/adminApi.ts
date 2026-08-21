import axios from "axios";


// ======================================================
// ADMIN PRODUCT TYPES
// ======================================================

export interface AdminProduct {

    id: number;

    name: string;

    price: number;

    description: string;

    stock: number;

    category: string;

    image_url: string | null;

    user?: {

        id: number;

        name: string;

        email: string;

    } | null;

}


// ======================================================
// ADMIN USER TYPES
// ======================================================

export interface AdminUser {

    id: number;

    name: string;

    email: string;

    role: string;

}


// ======================================================
// ADMIN ORDER ITEM
// ======================================================

export interface AdminOrderItem {

    id: number;

    productName: string;

    price: number;

    quantity: number;

    product?: {

        id: number;

        name: string;

        image_url?: string | null;

        category?: string;

    } | null;

}


// ======================================================
// ADMIN ORDER
// ======================================================

export interface AdminOrder {

    id: number;

    shippingAddress: string;

    totalAmount: number | string;

    status: string;

    paymentStatus?: string;

    createdAt: string;

    user?: {

        id: number;

        name: string;

        email: string;

    } | null;

    items: AdminOrderItem[];

}


// ======================================================
// FETCH ADMIN PRODUCTS
// ======================================================

export const fetchAdminProducts =
    async (): Promise<AdminProduct[]> => {

        const response =
            await axios.get<AdminProduct[]>(
                "/api/admin/products"
            );

        return response.data;

    };


// ======================================================
// FETCH SINGLE ADMIN PRODUCT
// ======================================================

export const fetchAdminProduct =
    async (
        id: number
    ): Promise<AdminProduct> => {

        const response =
            await axios.get<AdminProduct>(
                `/api/admin/products/${id}`
            );

        return response.data;

    };


// ======================================================
// CREATE ADMIN PRODUCT
// ======================================================

export interface CreateAdminProductData {

    name: string;

    price: number;

    description: string;

    stock: number;

    category: string;

    image: File | null;

}


export const createAdminProduct =
    async (
        data: CreateAdminProductData
    ) => {

        const formData =
            new FormData();


        formData.append(
            "name",
            data.name
        );


        formData.append(
            "price",
            String(data.price)
        );


        formData.append(
            "description",
            data.description
        );


        formData.append(
            "stock",
            String(data.stock)
        );


        formData.append(
            "category",
            data.category
        );


        if (data.image) {

            formData.append(
                "image",
                data.image
            );

        }


        const response =
            await axios.post(
                "/api/admin/products",
                formData
            );


        return response.data;

    };


// ======================================================
// UPDATE ADMIN PRODUCT
// ======================================================

export interface UpdateAdminProductData {

    name: string;

    price: number;

    description: string;

    stock: number;

    category: string;

}


export const updateAdminProduct =
    async (
        id: number,
        data: UpdateAdminProductData
    ) => {

        const response =
            await axios.put(
                `/api/admin/products/${id}`,
                data
            );


        return response.data;

    };


// ======================================================
// DELETE ADMIN PRODUCT
// ======================================================

export const deleteAdminProduct =
    async (
        id: number
    ) => {

        const response =
            await axios.delete(
                `/api/admin/products/${id}`
            );


        return response.data;

    };


// ======================================================
// FETCH ADMIN USERS
// ======================================================

export const fetchAdminUsers =
    async (): Promise<AdminUser[]> => {

        const response =
            await axios.get<AdminUser[]>(
                "/api/admin/users"
            );

        return response.data;

    };


// ======================================================
// UPDATE USER ROLE
// ======================================================

export const updateAdminUserRole =
    async (
        id: number,
        role: string
    ) => {

        const response =
            await axios.put(
                `/api/admin/users/${id}/role`,
                {
                    role,
                }
            );


        return response.data;

    };


// ======================================================
// DELETE USER
// ======================================================

export const deleteAdminUser =
    async (
        id: number
    ) => {

        const response =
            await axios.delete(
                `/api/admin/users/${id}`
            );


        return response.data;

    };


// ======================================================
// FETCH ALL ADMIN ORDERS
// ======================================================

export const fetchAdminOrders =
    async (): Promise<AdminOrder[]> => {

        const response =
            await axios.get<{
                orders: AdminOrder[];
            }>(
                "/api/admin/orders"
            );


        return response.data.orders;

    };

export const updateAdminOrderStatus =
    async (
        orderId: number,
        status: string
    ): Promise<AdminOrder> => {

        const response =
            await axios.put<{
                message: string;
                order: AdminOrder;
            }>(
                `/api/admin/orders/${orderId}/status`,
                {
                    status,
                }
            );


        return response.data.order;

    };
