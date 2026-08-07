"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../db/data-source");
const Product_1 = require("../entities/Product");
const productRepository = data_source_1.AppDataSource.getRepository(Product_1.Product);
// Create Product
const createProduct = async (productData) => {
    const product = productRepository.create(productData);
    return await productRepository.save(product);
};
// Get ALL Products
const findAllProducts = async () => {
    return await productRepository.find({
        relations: {
            user: true
        },
        order: {
            id: "DESC"
        }
    });
};
// Find Product By ID
const findProductById = async (id) => {
    return await productRepository.findOne({
        where: {
            id
        },
        relations: {
            user: true
        }
    });
};
// Update Product
const updateProduct = async (id, productData) => {
    await productRepository.update(id, productData);
    return await findProductById(id);
};
// Delete Product
const deleteProduct = async (id) => {
    await productRepository.delete(id);
};
exports.default = {
    createProduct,
    findAllProducts,
    findProductById,
    updateProduct,
    deleteProduct
};
