"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userRepository_1 = __importDefault(require("../repositories/userRepository"));
const productRepository_1 = __importDefault(require("../repositories/productRepository"));
// Admin Dashboard
const dashboard = async (req, res) => {
    try {
        const products = await productRepository_1.default.findAllProducts();
        const users = await userRepository_1.default.findAllUsers();
        res.render("admin/dashboard", {
            products,
            users,
            user: req.session.user
        });
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Unable to load dashboard");
        res.redirect("/login");
    }
};
// Show All Users
const showUsers = async (req, res) => {
    try {
        const users = await userRepository_1.default.findAllUsers();
        res.render("admin/users", {
            users,
            user: req.session.user
        });
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Error loading users");
        res.redirect("/admin");
    }
};
// Update User Role
const updateRole = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { role } = req.body;
        await userRepository_1.default.updateUserRole(id, role);
        req.flash("success", "User role updated successfully");
        res.redirect("/admin/users");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Unable to update user role");
        res.redirect("/admin/users");
    }
};
// Delete User
const deleteUser = async (req, res) => {
    try {
        const id = Number(req.params.id);
        await userRepository_1.default.deleteUser(id);
        req.flash("success", "User deleted successfully");
        res.redirect("/admin/users");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Unable to delete user");
        res.redirect("/admin/users");
    }
};
exports.default = {
    dashboard,
    showUsers,
    updateRole,
    deleteUser
};
