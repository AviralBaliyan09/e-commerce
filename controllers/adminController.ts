import { Request, Response } from "express";

import userRepository from "../repositories/userRepository";
import productRepository from "../repositories/productRepository";
import orderRepository from "../repositories/orderRepository";

// ==================================================
// ADMIN DASHBOARD
// ==================================================

const dashboard = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const products =
            await productRepository.findAllProducts();

        const users =
            await userRepository.findAllUsers();


        res.render(
            "admin/dashboard",
            {
                products,
                users,
                user: req.session.user
            }
        );

    } catch (error: unknown) {

        console.error(
            "Admin dashboard error:",
            error
        );

        req.flash(
            "error",
            "Unable to load dashboard"
        );

        res.redirect("/login");

    }

};


// ==================================================
// SHOW ALL USERS - OLD SERVER PAGE
// ==================================================

const showUsers = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const users =
            await userRepository.findAllUsers();


        res.render(
            "admin/users",
            {
                users,
                user: req.session.user
            }
        );

    } catch (error: unknown) {

        console.error(
            "Show users error:",
            error
        );

        req.flash(
            "error",
            "Error loading users"
        );

        res.redirect("/admin");

    }

};


// ==================================================
// ADMIN API - GET USERS
// ==================================================

const getAdminUsersApi = async (
    _req: Request,
    res: Response
): Promise<void> => {

    try {

        const users =
            await userRepository.findAllUsers();


        const safeUsers = users.map(user => ({

            id: user.id,

            name: user.name,

            email: user.email,

            role: user.role,

        }));


        res.json(safeUsers);

    } catch (error: unknown) {

        console.error(
            "Get admin users error:",
            error
        );

        res.status(500).json({

            message:
                "Failed to fetch users",

        });

    }

};


// ==================================================
// ADMIN API - UPDATE USER ROLE
// ==================================================

const updateRoleApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);

        const { role } =
            req.body;


        // ----------------------------
        // Validate ID
        // ----------------------------

        if (Number.isNaN(id)) {

            res.status(400).json({

                message:
                    "Invalid user ID",

            });

            return;

        }


        // ----------------------------
        // Validate Role
        // ----------------------------

        if (
            role !== "admin" &&
            role !== "customer"
        ) {

            res.status(400).json({

                message:
                    "Invalid role",

            });

            return;

        }


        // ----------------------------
        // Prevent changing own role
        // ----------------------------

        if (
            req.session.user?.id === id
        ) {

            res.status(400).json({

                message:
                    "You cannot change your own role",

            });

            return;

        }


        // ----------------------------
        // Update Role
        // ----------------------------

        const user =
            await userRepository.updateUserRole(
                id,
                role
            );


        if (!user) {

            res.status(404).json({

                message:
                    "User not found",

            });

            return;

        }


        // ----------------------------
        // Response
        // ----------------------------

        res.json({

            message:
                "User role updated successfully",

            user: {

                id: user.id,

                name: user.name,

                email: user.email,

                role: user.role,

            },

        });

    } catch (error: unknown) {

        console.error(
            "Update user role error:",
            error
        );

        res.status(500).json({

            message:
                "Failed to update user role",

        });

    }

};


// ==================================================
// ADMIN API - DELETE USER
// ==================================================

const deleteUserApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        // ----------------------------
        // Validate ID
        // ----------------------------

        if (Number.isNaN(id)) {

            res.status(400).json({

                message:
                    "Invalid user ID",

            });

            return;

        }


        // ----------------------------
        // Prevent deleting yourself
        // ----------------------------

        if (
            req.session.user?.id === id
        ) {

            res.status(400).json({

                message:
                    "You cannot delete your own account",

            });

            return;

        }


        // ----------------------------
        // Check User
        // ----------------------------

        const user =
            await userRepository.findUserById(id);


        if (!user) {

            res.status(404).json({

                message:
                    "User not found",

            });

            return;

        }


        // ----------------------------
        // Delete
        // ----------------------------

        await userRepository.deleteUser(id);


        res.json({

            message:
                "User deleted successfully",

        });

    } catch (error: unknown) {

        console.error(
            "Delete user error:",
            error
        );

        res.status(500).json({

            message:
                "Failed to delete user",

        });

    }

};


// ==================================================
// OLD SERVER - UPDATE ROLE
// ==================================================

const updateRole = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);

        const { role } =
            req.body;


        await userRepository.updateUserRole(
            id,
            role
        );


        req.flash(
            "success",
            "User role updated successfully"
        );


        res.redirect(
            "/admin/users"
        );

    } catch (error: unknown) {

        console.error(
            "Update role error:",
            error
        );

        req.flash(
            "error",
            "Unable to update user role"
        );

        res.redirect(
            "/admin/users"
        );

    }

};


// ==================================================
// OLD SERVER - DELETE USER
// ==================================================

const deleteUser = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const id =
            Number(req.params.id);


        await userRepository.deleteUser(
            id
        );


        req.flash(
            "success",
            "User deleted successfully"
        );


        res.redirect(
            "/admin/users"
        );

    } catch (error: unknown) {

        console.error(
            "Delete user error:",
            error
        );

        req.flash(
            "error",
            "Unable to delete user"
        );

        res.redirect(
            "/admin/users"
        );

    }

};

// ==================================================
// ADMIN API - GET ALL ORDERS
// ==================================================

const getAdminOrdersApi = async (
    _req: Request,
    res: Response
): Promise<void> => {

    try {

        const orders =
            await orderRepository.getAllOrders();


        res.json({
            orders,
        });

    }
    catch (error: unknown) {

        console.error(
            "Get admin orders error:",
            error
        );


        res.status(500).json({

            message:
                "Failed to fetch orders",

        });

    }

};


// ==================================================
// ADMIN API - UPDATE ORDER STATUS
// ==================================================

const updateOrderStatusApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const orderId =
            Number(req.params.id);


        const { status } =
            req.body;


        if (
            Number.isNaN(orderId)
        ) {

            res.status(400).json({

                message:
                    "Invalid order ID",

            });

            return;

        }


        if (
            typeof status !== "string"
        ) {

            res.status(400).json({

                message:
                    "Order status is required",

            });

            return;

        }


        const order =
            await orderRepository.updateOrderStatus(
                orderId,
                status
            );


        if (!order) {

            res.status(404).json({

                message:
                    "Order not found",

            });

            return;

        }


        res.json({

            message:
                "Order status updated successfully",

            order,

        });

    }
    catch (error: unknown) {

        console.error(
            "Update order status error:",
            error
        );


        const message =
            error instanceof Error
                ? error.message
                : "Failed to update order status";


        res.status(400).json({

            message,

        });

    }

};

// ==================================================
// EXPORT
// ==================================================

export default {

    dashboard,

    showUsers,

    getAdminUsersApi,

    updateRoleApi,

    deleteUserApi,

    updateRole,

    deleteUser,

    getAdminOrdersApi,

    updateOrderStatusApi,

};