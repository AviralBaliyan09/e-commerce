"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = __importDefault(require("../controllers/authController"));
const router = express_1.default.Router();
router.get("/register", authController_1.default.showRegister);
router.post("/register", authController_1.default.registerUser);
router.get("/login", authController_1.default.showLogin);
router.post("/login", authController_1.default.loginUser);
router.get("/logout", authController_1.default.logoutUser);
exports.default = router;
