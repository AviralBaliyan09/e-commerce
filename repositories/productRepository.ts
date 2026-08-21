import { AppDataSource } from "../db/data-source";
import { Product } from "../entities/Product";


// ==================================================
// REPOSITORY
// ==================================================

const productRepository =
    AppDataSource.getRepository(Product);


// ==================================================
// CREATE PRODUCT
// ==================================================

const createProduct = async (
    productData: Partial<Product>
): Promise<Product> => {

    const product =
        productRepository.create(
            productData
        );

    return await productRepository.save(
        product
    );

};


// ==================================================
// GET ALL PRODUCTS
// ==================================================

const findAllProducts = async (): Promise<Product[]> => {

    return await productRepository.find({

        relations: {
            user: true,
        },

        order: {
            id: "DESC",
        },

    });

};


// ==================================================
// GET PRODUCTS BY CATEGORY
// ==================================================

const findProductsByCategory = async (
    category: string
): Promise<Product[]> => {

    return await productRepository.find({

        where: {
            category,
        },

        relations: {
            user: true,
        },

        order: {
            id: "DESC",
        },

    });

};


// ==================================================
// FIND PRODUCT BY ID
// ==================================================

const findProductById = async (
    id: number
): Promise<Product | null> => {

    return await productRepository.findOne({

        where: {
            id,
        },

        relations: {
            user: true,
        },

    });

};


// ==================================================
// UPDATE PRODUCT
// ==================================================

const updateProduct = async (
    id: number,
    productData: Partial<Product>
): Promise<Product | null> => {

    await productRepository.update(
        id,
        productData
    );

    return await findProductById(
        id
    );

};


// ==================================================
// DELETE PRODUCT
// ==================================================

const deleteProduct = async (
    id: number
): Promise<void> => {

    await productRepository.delete(
        id
    );

};


// ==================================================
// EXPORT
// ==================================================

export default {

    createProduct,

    findAllProducts,

    findProductsByCategory,

    findProductById,

    updateProduct,

    deleteProduct,

};