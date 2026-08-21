import argon2 from "argon2";
import { Request, Response } from "express";

import userRepository from "../repositories/userRepository";


// ============================
// Login
// ============================

const login = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const {
            email,
            password,
        } = req.body;


        // Find user

        const user =
            await userRepository.findUserByEmail(
                email
            );


        if (!user) {

            res.status(401).json({
                message: "Invalid email or password",
            });

            return;
        }


        // Verify password

        const isMatch =
            await argon2.verify(
                user.password,
                password
            );


        if (!isMatch) {

            res.status(401).json({
                message: "Invalid email or password",
            });

            return;
        }


        // Create session

        req.session.user = {

            id: user.id,

            name: user.name,

            email: user.email,

            role: user.role,

        };


        // Send response

        res.status(200).json({

            message: "Login successful",

            user: {

                id: user.id,

                name: user.name,

                email: user.email,

                role: user.role,

            },

        });

    } catch (error) {

        console.error(
            "API Login Error:",
            error
        );


        res.status(500).json({

            message: "Login failed",

        });

    }

};


// ============================
// Current User
// ============================

const getCurrentUser = (
    req: Request,
    res: Response
): void => {

    if (!req.session.user) {

        res.status(401).json({
            message: "Not authenticated",
        });

        return;
    }


    res.status(200).json({

        user: req.session.user,

    });

};


// ============================
// Logout
// ============================

const logout = (
    req: Request,
    res: Response
): void => {

    req.session.destroy((error) => {

        if (error) {

            console.error(
                "Logout Error:",
                error
            );

            res.status(500).json({

                message: "Logout failed",

            });

            return;
        }


        res.clearCookie("connect.sid");


        res.status(200).json({

            message: "Logout successful",

        });

    });

};


// ============================
// Export
// ============================

export default {

    login,

    getCurrentUser,

    logout,

};