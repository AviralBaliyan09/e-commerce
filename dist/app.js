"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const express_session_1 = __importDefault(require("express-session"));
const dotenv_1 = __importDefault(require("dotenv"));
const connect_flash_1 = __importDefault(require("connect-flash"));
const data_source_1 = require("./db/data-source");
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
const cartRoutes_1 = __importDefault(require("./routes/cartRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
// =====================
// View Engine
// =====================
app.set("view engine", "ejs");
app.set("views", path_1.default.join(__dirname, "../views"));
// =====================
// Static Files
// =====================
app.use(express_1.default.static(path_1.default.join(__dirname, "../public")));
// =====================
// Body Parser
// =====================
app.use(express_1.default.urlencoded({
    extended: true
}));
app.use(express_1.default.json());
// =====================
// Session
// =====================
app.use((0, express_session_1.default)({
    secret: process.env.SESSION_SECRET || "secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24,
        httpOnly: true
    }
}));
// =====================
// Flash Messages
// =====================
app.use((0, connect_flash_1.default)());
app.use((req, res, next) => {
    res.locals.success =
        req.flash("success");
    res.locals.error =
        req.flash("error");
    res.locals.info =
        req.flash("info");
    next();
});
// =====================
// Routes
// =====================
app.use("/", authRoutes_1.default);
app.use("/", productRoutes_1.default);
app.use("/", cartRoutes_1.default);
app.use("/", adminRoutes_1.default);
// Home Route
app.get("/", (_req, res) => {
    res.render("home");
});
// =====================
// Server
// =====================
const PORT = Number(process.env.PORT) || 3000;
data_source_1.AppDataSource.initialize()
    .then(() => {
    console.log("✅ TypeORM Connected Successfully");
    app.listen(PORT, () => {
        console.log(`🚀 Server Running at http://localhost:${PORT}`);
    });
})
    .catch((err) => {
    console.log("❌ Database Connection Failed");
    console.log(err.message);
});
