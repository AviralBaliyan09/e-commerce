import express from "express";
import apiAuthController from "../controllers/apiAuthController";

const router = express.Router();


router.post(
    "/login",
    apiAuthController.login
);


router.get(
    "/me",
    apiAuthController.getCurrentUser
);


router.post(
    "/logout",
    apiAuthController.logout
);


export default router;