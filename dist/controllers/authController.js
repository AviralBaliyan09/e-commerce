"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const argon2_1 = __importDefault(require("argon2"));
const userRepository_1 = __importDefault(require("../repositories/userRepository"));
// Show Register Page
const showRegister = (_req, res) => {
    res.render("register");
};
// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;
        if (password !== confirmPassword) {
            req.flash("error", "Passwords do not match");
            res.redirect("/register");
            return;
        }
        const existingUser = await userRepository_1.default.findUserByEmail(email);
        if (existingUser) {
            req.flash("error", "Email already exists");
            res.redirect("/register");
            return;
        }
        const hashedPassword = await argon2_1.default.hash(password, {
            type: argon2_1.default.argon2id
        });
        const newUser = await userRepository_1.default.createUser(name, email, hashedPassword);
        req.session.user = {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        };
        req.flash("success", "Registration successful. Please login.");
        res.redirect("/login");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Registration failed");
        res.redirect("/register");
    }
};
// Show Login
const showLogin = (req, res) => {
    if (req.query.logout) {
        req.flash("success", "Logged out successfully");
    }
    res.render("login");
};
// Login User
// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userRepository_1.default.findUserByEmail(email);
        if (!user) {
            req.flash("error", "Invalid email or password");
            return res.redirect("/login");
        }
        const isMatch = await argon2_1.default.verify(user.password, password);
        if (!isMatch) {
            req.flash("error", "Invalid email or password");
            return res.redirect("/login");
        }
        req.session.user = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };
        if (user.role === "admin") {
            req.flash("success", "Welcome Admin");
            return res.redirect("/admin");
        }
        req.flash("success", "Login successful");
        return res.redirect("/products");
    }
    catch (err) {
        console.log(err);
        req.flash("error", "Login failed");
        return res.redirect("/login");
    }
};
// Logout
// Logout
const logoutUser = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);
            req.flash("error", "Logout failed");
            res.redirect("/products");
            return;
        }
        res.clearCookie("connect.sid");
        // create new session for flash message
        req.session = null;
        res.redirect("/login?logout=true");
    });
};
exports.default = {
    showRegister,
    registerUser,
    showLogin,
    loginUser,
    logoutUser
};
