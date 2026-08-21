import axios from "axios";


// ==========================================
// Product Type
// ==========================================

export interface Product {

    id: number;

    name: string;

    price: number;

    description: string;

    stock: number;

    image_url: string | null;

    category: string;

}


// ==========================================
// Get All Products
// ==========================================

export const fetchProducts = async (): Promise<Product[]> => {

    const response = await axios.get<Product[]>(
        "/api/products"
    );

    return response.data;

};


// ==========================================
// Get Single Product
// ==========================================

export const fetchProductById = async (
    id: number
): Promise<Product> => {

    const response = await axios.get<Product>(
        `/api/products/${id}`
    );

    return response.data;

};