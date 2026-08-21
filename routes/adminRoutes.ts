import express from "express";

import adminController from "../controllers/adminController";
import productController from "../controllers/productController";

import isAdmin from "../middleware/adminMiddleware";
import isAuthenticated from "../middleware/authMiddleware";

import upload from "../config/multer";


const router = express.Router();


// ==================================================
// ADMIN DASHBOARD
// ==================================================

router.get(
    "/admin",
    isAuthenticated,
    isAdmin,
    adminController.dashboard
);


// ==================================================
// ADMIN PRODUCTS API
// ==================================================


// Get All Products

router.get(
    "/api/admin/products",
    isAuthenticated,
    isAdmin,
    productController.getAdminProductsApi
);


// Get Single Product

router.get(
    "/api/admin/products/:id",
    isAuthenticated,
    isAdmin,
    productController.getProductByIdApi
);


// Add Product

router.post(
    "/api/admin/products",
    isAuthenticated,
    isAdmin,
    upload.single("image"),
    productController.addProductApi
);


// Update Product

router.put(
    "/api/admin/products/:id",
    isAuthenticated,
    isAdmin,
    productController.updateProductApi
);


// Delete Product

router.delete(
    "/api/admin/products/:id",
    isAuthenticated,
    isAdmin,
    productController.deleteProductApi
);


// ==================================================
// ADMIN USERS API
// ==================================================


// Get All Users

router.get(
    "/api/admin/users",
    isAuthenticated,
    isAdmin,
    adminController.getAdminUsersApi
);


// Update User Role

router.put(
    "/api/admin/users/:id/role",
    isAuthenticated,
    isAdmin,
    adminController.updateRoleApi
);


// Delete User

router.delete(
    "/api/admin/users/:id",
    isAuthenticated,
    isAdmin,
    adminController.deleteUserApi
);


// ==================================================
// ADMIN ORDERS
// ==================================================

router.get(
    "/api/admin/orders",
    isAuthenticated,
    isAdmin,
    adminController.getAdminOrdersApi
);


router.put(
    "/api/admin/orders/:id/status",
    isAuthenticated,
    isAdmin,
    adminController.updateOrderStatusApi
);
// ==================================================
// EXPORT
// ==================================================

export default router;