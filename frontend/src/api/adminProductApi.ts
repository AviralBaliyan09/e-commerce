import axios from "axios";


// ==========================================
// Admin Product Type
// ==========================================

export interface AdminProduct {

    id: number;

    name: string;

    price: number;

    description: string;

    stock: number;

    image_url: string | null;

    user: {

        id: number;

        name: string;

        email: string;

    } | null;

}


// ==========================================
// Create Product Data
// ==========================================

export interface CreateProductData {

    name: string;

    price: number;

    description: string;

    stock: number;

}


// ==========================================
// Update Product Data
// ==========================================

export interface UpdateProductData {

    name: string;

    price: number;

    description: string;

    stock: number;

}


// ==========================================
// Get Admin Products
// ==========================================

export const fetchAdminProducts =
    async (): Promise<AdminProduct[]> => {

        const response =
            await axios.get<AdminProduct[]>(
                "/api/admin/products"
            );

        return response.data;

    };


// ==========================================
// Create Product
// ==========================================

export const createProduct =
    async (
        productData: CreateProductData
    ): Promise<AdminProduct> => {

        const response =
            await axios.post<{
                product: AdminProduct;
            }>(
                "/api/admin/products",
                productData
            );

        return response.data.product;

    };


// ==========================================
// Update Product
// ==========================================

export const updateProduct =
    async (
        id: number,
        productData: UpdateProductData
    ): Promise<AdminProduct> => {

        const response =
            await axios.put<{
                product: AdminProduct;
            }>(
                `/api/admin/products/${id}`,
                productData
            );

        return response.data.product;

    };


// ==========================================
// Delete Product
// ==========================================

export const deleteProduct =
    async (
        id: number
    ): Promise<void> => {

        await axios.delete(
            `/api/admin/products/${id}`
        );

    };