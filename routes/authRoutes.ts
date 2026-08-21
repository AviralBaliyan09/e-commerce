import express from "express";
import authController from "../controllers/authController";
const router = express.Router();

router.get(
    "/register",
    authController.showRegister
);

router.post(
    "/register",
    authController.registerUser
);

router.post(
    "/api/auth/register",
    authController.registerUserApi
);

router.get(
    "/login",
    authController.showLogin
);

router.post(
    "/login",
    authController.loginUser
);

router.get(
    "/logout",
    authController.logoutUser
);

export default router;