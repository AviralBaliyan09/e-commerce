"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_1 = __importDefault(require("../config/multer"));
const productController_1 = __importDefault(require("../controllers/productController"));
const authMiddleware_1 = __importDefault(require("../middleware/authMiddleware"));
const adminMiddleware_1 = __importDefault(require("../middleware/adminMiddleware"));
const router = express_1.default.Router();
// Customer + Admin can view products
router.get("/products", authMiddleware_1.default, productController_1.default.showProducts);
// Admin only add product
router.get("/add-product", authMiddleware_1.default, adminMiddleware_1.default, productController_1.default.showAddProduct);
router.post("/add-product", authMiddleware_1.default, adminMiddleware_1.default, multer_1.default.single("image"), productController_1.default.addProduct);
// Admin only edit
router.get("/edit-product/:id", authMiddleware_1.default, adminMiddleware_1.default, productController_1.default.showEditProduct);
router.post("/update-product/:id", authMiddleware_1.default, adminMiddleware_1.default, productController_1.default.updateProduct);
// Admin only delete
router.get("/delete-product/:id", authMiddleware_1.default, adminMiddleware_1.default, productController_1.default.deleteProduct);
exports.default = router;
