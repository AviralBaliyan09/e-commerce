"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminController_1 = __importDefault(require("../controllers/adminController"));
const adminMiddleware_1 = __importDefault(require("../middleware/adminMiddleware"));
const productController_1 = __importDefault(require("../controllers/productController"));
const router = express_1.default.Router();
router.get("/admin", adminMiddleware_1.default, adminController_1.default.dashboard);
// Show Add Product Page
router.get("/add-Product", adminMiddleware_1.default, productController_1.default.showAddProduct);
// Add Product
router.post("/add-Product", adminMiddleware_1.default, productController_1.default.addProduct);
router.get("/admin/users", adminMiddleware_1.default, adminController_1.default.showUsers);
// View Products
router.get("/products", adminMiddleware_1.default, productController_1.default.showProducts);
router.post("/admin/users/:id/role", adminMiddleware_1.default, adminController_1.default.updateRole);
router.post("/admin/users/:id/delete", adminMiddleware_1.default, adminController_1.default.deleteUser);
exports.default = router;
