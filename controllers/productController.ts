import { Request, Response } from "express";

import productRepository from "../repositories/productRepository";
import userRepository from "../repositories/userRepository";


interface MulterRequest extends Request {

    file?: Express.Multer.File;

}


// ==================================================
// CATEGORY
// ==================================================

const DEFAULT_CATEGORY = "Electronics";


// ==================================================
// SHOW PRODUCTS
// ==================================================

const showProducts = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const products =
            await productRepository.findAllProducts();


        res.render(
            "products",
            {
                products,
                user: req.session.user,
            }
        );

    }
    catch (error) {

        console.error(
            "Show products error:",
            error
        );


        req.flash(
            "error",
            "Error fetching products"
        );


        res.redirect("/");

    }

};


// ==================================================
// API - GET ALL PRODUCTS
// ==================================================

const getProductsApi = async (
    _req: Request,
    res: Response
): Promise<void> => {

    try {

        const products =
            await productRepository.findAllProducts();


        const safeProducts =
            products.map((product) => ({

                id: product.id,

                name: product.name,

                price: product.price,

                description:
                    product.description,

                stock:
                    product.stock,

                image_url:
                    product.image_url,

                category:
                    product.category ||
                    DEFAULT_CATEGORY,

            }));


        res.json(safeProducts);

    }
    catch (error) {

        console.error(
            "Get products API error:",
            error
        );


        res.status(500).json({

            message:
                "Error fetching products",

        });

    }

};


// ==================================================
// API - GET SINGLE PRODUCT
// ==================================================

const getProductByIdApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        if (Number.isNaN(id)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const product =
            await productRepository.findProductById(
                id
            );


        if (!product) {

            res.status(404).json({

                message:
                    "Product not found",

            });

            return;

        }


        const safeProduct = {

            id: product.id,

            name: product.name,

            price: product.price,

            description:
                product.description,

            stock:
                product.stock,

            image_url:
                product.image_url,

            category:
                product.category ||
                DEFAULT_CATEGORY,

        };


        res.json(safeProduct);

    }
    catch (error) {

        console.error(
            "Get product API error:",
            error
        );


        res.status(500).json({

            message:
                "Error fetching product",

        });

    }

};


// ==================================================
// SHOW ADD PRODUCT
// ==================================================

const showAddProduct = (
    _req: Request,
    res: Response
): void => {

    res.render(
        "addProduct"
    );

};


// ==================================================
// ADD PRODUCT
// ==================================================

const addProduct = async (
    req: MulterRequest,
    res: Response
): Promise<void> => {

    try {

        const {

            name,

            price,

            description,

            stock,

            category,

        } = req.body;


        const image_url =
            req.file?.filename ?? null;


        const userId =
            req.session.user?.id;


        if (!userId) {

            req.flash(
                "error",
                "Please login first"
            );


            res.redirect("/login");

            return;

        }


        const user =
            await userRepository.findUserById(
                userId
            );


        if (!user) {

            req.flash(
                "error",
                "User not found"
            );


            res.redirect("/products");

            return;

        }


        await productRepository.createProduct({

            name,

            price: Number(price),

            description,

            stock: Number(stock),

            category:
                category ||
                DEFAULT_CATEGORY,

            image_url,

            user,

        });


        req.flash(
            "success",
            "Product added successfully"
        );


        res.redirect("/products");

    }
    catch (error) {

        console.error(
            "Add product error:",
            error
        );


        req.flash(
            "error",
            "Error adding product"
        );


        res.redirect("/add-product");

    }

};


// ==================================================
// SHOW EDIT PRODUCT
// ==================================================

const showEditProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        const product =
            await productRepository.findProductById(
                id
            );


        if (!product) {

            req.flash(
                "error",
                "Product not found"
            );


            res.redirect("/products");

            return;

        }


        if (
            product.user.id !==
            req.session.user?.id
        ) {

            req.flash(
                "error",
                "You cannot edit this product"
            );


            res.redirect("/products");

            return;

        }


        res.render(
            "editProduct",
            {
                product,
            }
        );

    }
    catch (error) {

        console.error(
            "Show edit product error:",
            error
        );


        req.flash(
            "error",
            "Error loading product"
        );


        res.redirect("/products");

    }

};


// ==================================================
// UPDATE PRODUCT
// ==================================================

const updateProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        const product =
            await productRepository.findProductById(
                id
            );


        if (
            !product ||
            product.user.id !==
            req.session.user?.id
        ) {

            req.flash(
                "error",
                "You cannot update this product"
            );


            res.redirect("/products");

            return;

        }


        const {

            name,

            price,

            description,

            stock,

            category,

        } = req.body;


        await productRepository.updateProduct(

            id,

            {

                name,

                price: Number(price),

                description,

                stock: Number(stock),

                category:
                    category ||
                    DEFAULT_CATEGORY,

            }

        );


        req.flash(
            "success",
            "Product updated successfully"
        );


        res.redirect("/products");

    }
    catch (error) {

        console.error(
            "Update product error:",
            error
        );


        req.flash(
            "error",
            "Error updating product"
        );


        res.redirect("/products");

    }

};


// ==================================================
// DELETE PRODUCT
// ==================================================

const deleteProduct = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        const product =
            await productRepository.findProductById(
                id
            );


        if (
            !product ||
            product.user.id !==
            req.session.user?.id
        ) {

            req.flash(
                "error",
                "You cannot delete this product"
            );


            res.redirect("/products");

            return;

        }


        await productRepository.deleteProduct(
            id
        );


        req.flash(
            "success",
            "Product deleted successfully"
        );


        res.redirect("/products");

    }
    catch (error) {

        console.error(
            "Delete product error:",
            error
        );


        req.flash(
            "error",
            "Error deleting product"
        );


        res.redirect("/products");

    }

};


// ==================================================
// ADMIN API - GET PRODUCTS
// ==================================================

const getAdminProductsApi = async (
    _req: Request,
    res: Response
): Promise<void> => {

    try {

        const products =
            await productRepository.findAllProducts();


        const safeProducts =
            products.map((product) => ({

                id: product.id,

                name: product.name,

                price: product.price,

                description:
                    product.description,

                stock:
                    product.stock,

                image_url:
                    product.image_url,

                category:
                    product.category ||
                    DEFAULT_CATEGORY,

                user: product.user
                    ? {

                        id:
                            product.user.id,

                        name:
                            product.user.name,

                        email:
                            product.user.email,

                    }
                    : null,

            }));


        res.json(safeProducts);

    }
    catch (error) {

        console.error(
            "Get admin products API error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to fetch admin products",

        });

    }

};


// ==================================================
// ADMIN API - ADD PRODUCT
// ==================================================

const addProductApi = async (
    req: MulterRequest,
    res: Response
): Promise<void> => {

    try {

        const {

            name,

            price,

            description,

            stock,

            category,

        } = req.body;


        // ============================
        // Check Login
        // ============================

        const userId =
            req.session.user?.id;


        if (!userId) {

            res.status(401).json({

                message:
                    "Please login first",

            });

            return;

        }


        // ============================
        // Validate Fields
        // ============================

        if (
            !name ||
            price === undefined ||
            price === "" ||
            !description ||
            stock === undefined ||
            stock === ""
        ) {

            res.status(400).json({

                message:
                    "All fields are required",

            });

            return;

        }


        // ============================
        // Validate Numbers
        // ============================

        const numericPrice =
            Number(price);

        const numericStock =
            Number(stock);


        if (
            Number.isNaN(numericPrice) ||
            Number.isNaN(numericStock)
        ) {

            res.status(400).json({

                message:
                    "Price and stock must be valid numbers",

            });

            return;

        }


        // ============================
        // Find User
        // ============================

        const user =
            await userRepository.findUserById(
                userId
            );


        if (!user) {

            res.status(404).json({

                message:
                    "User not found",

            });

            return;

        }


        // ============================
        // Create Product
        // ============================

        const product =
            await productRepository.createProduct({

                name,

                price:
                    numericPrice,

                description,

                stock:
                    numericStock,

                category:
                    category ||
                    DEFAULT_CATEGORY,

                image_url:
                    req.file?.filename ??
                    null,

                user,

            });


        // ============================
        // Response
        // ============================

        res.status(201).json({

            message:
                "Product created successfully",

            product: {

                id:
                    product.id,

                name:
                    product.name,

                price:
                    product.price,

                description:
                    product.description,

                stock:
                    product.stock,

                image_url:
                    product.image_url,

                category:
                    product.category,

            },

        });

    }
    catch (error: unknown) {

        console.error(
            "Add product API error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to create product",

        });

    }

};


// ==================================================
// ADMIN API - UPDATE PRODUCT
// ==================================================

const updateProductApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        if (Number.isNaN(id)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const product =
            await productRepository.findProductById(
                id
            );


        if (!product) {

            res.status(404).json({

                message:
                    "Product not found",

            });

            return;

        }


        const {

            name,

            price,

            description,

            stock,

            category,

        } = req.body;


        if (
            !name ||
            price === undefined ||
            description === undefined ||
            stock === undefined
        ) {

            res.status(400).json({

                message:
                    "All fields are required",

            });

            return;

        }


        const numericPrice =
            Number(price);

        const numericStock =
            Number(stock);


        if (
            Number.isNaN(numericPrice) ||
            Number.isNaN(numericStock)
        ) {

            res.status(400).json({

                message:
                    "Price and stock must be valid numbers",

            });

            return;

        }


        const updatedProduct =
            await productRepository.updateProduct(

                id,

                {

                    name,

                    price:
                        numericPrice,

                    description,

                    stock:
                        numericStock,

                    category:
                        category ||
                        DEFAULT_CATEGORY,

                }

            );


        res.json({

            message:
                "Product updated successfully",

            product: updatedProduct,

        });

    }
    catch (error) {

        console.error(
            "Update product API error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to update product",

        });

    }

};


// ==================================================
// ADMIN API - DELETE PRODUCT
// ==================================================

const deleteProductApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        if (Number.isNaN(id)) {

            res.status(400).json({

                message:
                    "Invalid product ID",

            });

            return;

        }


        const product =
            await productRepository.findProductById(
                id
            );


        if (!product) {

            res.status(404).json({

                message:
                    "Product not found",

            });

            return;

        }


        await productRepository.deleteProduct(
            id
        );


        res.json({

            message:
                "Product deleted successfully",

        });

    }
    catch (error) {

        console.error(
            "Delete product API error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to delete product",

        });

    }

};


// ==================================================
// EXPORT
// ==================================================

export default {

    showProducts,

    getProductsApi,

    getProductByIdApi,

    showAddProduct,

    addProduct,

    showEditProduct,

    updateProduct,

    deleteProduct,

    getAdminProductsApi,

    addProductApi,

    updateProductApi,

    deleteProductApi,

};