import express from "express";

import upload from "../config/multer";
import productController from "../controllers/productController";

import isAuthenticated from "../middleware/authMiddleware";
import isAdmin from "../middleware/adminMiddleware";



const router = express.Router();

// API - Customer + Admin can get all products

router.get(
    "/api/products",
    isAuthenticated,
    productController.getProductsApi
);

router.get(
    "/api/products/:id",
    isAuthenticated,
    productController.getProductByIdApi
);

// Customer + Admin can view products

router.get(
    "/products",
    isAuthenticated,
    productController.showProducts
);




// Admin only add product

router.get(
    "/add-product",
    isAuthenticated,
    isAdmin,
    productController.showAddProduct
);


router.post(
    "/add-product",
    isAuthenticated,
    isAdmin,
    upload.single("image"),
    productController.addProduct
);




// Admin only edit

router.get(
    "/edit-product/:id",
    isAuthenticated,
    isAdmin,
    productController.showEditProduct
);


router.post(
    "/update-product/:id",
    isAuthenticated,
    isAdmin,
    productController.updateProduct
);




// Admin only delete

router.get(
    "/delete-product/:id",
    isAuthenticated,
    isAdmin,
    productController.deleteProduct
);



export default router;