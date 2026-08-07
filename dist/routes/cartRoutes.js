"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cartController_1 = __importDefault(require("../controllers/cartController"));
const authMiddleware_1 = __importDefault(require("../middleware/authMiddleware"));
const router = express_1.default.Router();
router.get("/cart", authMiddleware_1.default, cartController_1.default.showCart);
router.post("/cart/add/:id", authMiddleware_1.default, cartController_1.default.addToCart);
router.post("/cart/update/:id", authMiddleware_1.default, cartController_1.default.updateCartQuantity);
router.post("/cart/remove/:id", authMiddleware_1.default, cartController_1.default.removeCartItem);
exports.default = router;
