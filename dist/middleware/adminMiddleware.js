"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const isAdmin = (req, res, next) => {
    if (!req.session.user ||
        req.session.user.role !== "admin") {
        res.send("Access Denied");
        return;
    }
    next();
};
exports.default = isAdmin;
