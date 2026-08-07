import express from "express";

import adminController from "../controllers/adminController";

import isAdmin from "../middleware/adminMiddleware";
import productController from "../controllers/productController";

const router = express.Router();



router.get(
    "/admin",
    isAdmin,
    adminController.dashboard
);

// Show Add Product Page
router.get(
    "/add-Product",
    isAdmin,
    productController.showAddProduct
);


// Add Product
router.post(
    "/add-Product",
    isAdmin,
    productController.addProduct
);

router.get(
    "/admin/users",
    isAdmin,
    adminController.showUsers
);

// View Products
router.get(
    "/products",
    isAdmin,
    productController.showProducts
);

router.post(
    "/admin/users/:id/role",
    isAdmin,
    adminController.updateRole
);



router.post(
    "/admin/users/:id/delete",
    isAdmin,
    adminController.deleteUser
);



export default router;