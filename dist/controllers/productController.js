"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const productRepository_1 = __importDefault(require("../repositories/productRepository"));
const userRepository_1 = __importDefault(require("../repositories/userRepository"));
// Show Products
const showProducts = async (req, res) => {
    try {
        const products = await productRepository_1.default.findAllProducts();
        res.render("products", {
            products,
            user: req.session.user
        });
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error fetching products");
        res.redirect("/");
    }
};
// Show Add Product
const showAddProduct = (_req, res) => {
    res.render("addProduct");
};
// Add Product
const addProduct = async (req, res) => {
    try {
        const { name, price, description, stock } = req.body;
        const image_url = req.file?.filename ?? null;
        const userId = req.session.user?.id;
        if (!userId) {
            req.flash("error", "Please login first");
            res.redirect("/login");
            return;
        }
        const user = await userRepository_1.default.findUserById(userId);
        if (!user) {
            req.flash("error", "User not found");
            res.redirect("/products");
            return;
        }
        await productRepository_1.default.createProduct({
            name,
            price,
            description,
            stock,
            image_url,
            user
        });
        req.flash("success", "Product added successfully");
        res.redirect("/products");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error adding product");
        res.redirect("/add-product");
    }
};
// Show Edit Product
const showEditProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await productRepository_1.default.findProductById(id);
        if (!product) {
            req.flash("error", "Product not found");
            res.redirect("/products");
            return;
        }
        if (product.user.id !== req.session.user?.id) {
            req.flash("error", "You cannot edit this product");
            res.redirect("/products");
            return;
        }
        res.render("editProduct", {
            product
        });
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error loading product");
        res.redirect("/products");
    }
};
// Update Product
const updateProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await productRepository_1.default.findProductById(id);
        if (!product ||
            product.user.id !== req.session.user?.id) {
            req.flash("error", "You cannot update this product");
            res.redirect("/products");
            return;
        }
        const { name, price, description, stock } = req.body;
        await productRepository_1.default.updateProduct(id, {
            name,
            price,
            description,
            stock
        });
        req.flash("success", "Product updated successfully");
        res.redirect("/products");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error updating product");
        res.redirect("/products");
    }
};
// Delete Product
const deleteProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await productRepository_1.default.findProductById(id);
        if (!product ||
            product.user.id !== req.session.user?.id) {
            req.flash("error", "You cannot delete this product");
            res.redirect("/products");
            return;
        }
        await productRepository_1.default.deleteProduct(id);
        req.flash("success", "Product deleted successfully");
        res.redirect("/products");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error deleting product");
        res.redirect("/products");
    }
};
exports.default = {
    showProducts,
    showAddProduct,
    addProduct,
    showEditProduct,
    updateProduct,
    deleteProduct
};
