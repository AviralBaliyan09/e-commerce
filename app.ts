import express from "express";
import path from "path";
import session from "express-session";
import dotenv from "dotenv";
import flash from "connect-flash";

import { AppDataSource } from "./db/data-source";

import productRoutes from "./routes/productRoutes";
import authRoutes from "./routes/authRoutes";
import adminRoutes from "./routes/adminRoutes";
import cartRoutes from "./routes/cartRoutes";
import apiAuthRoutes from "./routes/apiAuthRoutes";
import orderRoutes from "./routes/orderRoutes";
import wishlistRoutes from "./routes/wishlistRoutes";
import paymentRoutes from "./routes/paymentRoutes";

dotenv.config();

const app: express.Application = express();


// ==================================================
// PATHS
// ==================================================

const publicDirectory =
    path.join(
        process.cwd(),
        "public"
    );

const imagesDirectory =
    path.join(
        publicDirectory,
        "images"
    );


// ==================================================
// VIEW ENGINE
// ==================================================

app.set(
    "view engine",
    "ejs"
);

app.set(
    "views",
    path.join(
        process.cwd(),
        "views"
    )
);


// ==================================================
// STATIC FILES
// ==================================================

// Everything inside public is available from "/"

app.use(
    express.static(
        publicDirectory
    )
);


// Explicit image route
// public/images/example.jpg
// becomes
// http://localhost:3000/images/example.jpg

app.use(
    "/images",
    express.static(
        imagesDirectory
    )
);


// ==================================================
// BODY PARSER
// ==================================================

app.use(
    express.urlencoded({
        extended: true,
    })
);

app.use(
    express.json()
);


// ==================================================
// SESSION
// ==================================================

app.use(
    session({

        secret:
            process.env.SESSION_SECRET ||
            "secret-key",

        resave: false,

        saveUninitialized: false,

        cookie: {

            maxAge:
                1000 *
                60 *
                60 *
                24,

            httpOnly: true,

        },

    })
);


// ==================================================
// FLASH
// ==================================================

app.use(
    flash()
);


app.use(
    (
        req: express.Request,
        res: express.Response,
        next: express.NextFunction
    ) => {

        res.locals.success =
            req.flash("success");

        res.locals.error =
            req.flash("error");

        res.locals.info =
            req.flash("info");

        next();

    }
);


// ==================================================
// API AUTH
// ==================================================

app.use(
    "/api/auth",
    apiAuthRoutes
);


// ==================================================
// ROUTES
// ==================================================

app.use(
    "/",
    authRoutes
);

app.use(
    "/",
    productRoutes
);

app.use(
    "/",
    cartRoutes
);

app.use(
    "/",
    orderRoutes
);

app.use(
    "/",
    adminRoutes
);

app.use(wishlistRoutes);

app.use(
    paymentRoutes
);
// ==================================================
// HOME
// ==================================================

app.get(
    "/",
    (
        _req: express.Request,
        res: express.Response
    ) => {

        res.render(
            "home"
        );

    }
);


// ==================================================
// SERVER
// ==================================================

const PORT =
    Number(
        process.env.PORT
    ) || 3000;


AppDataSource.initialize()

    .then(() => {

        console.log(
            "✅ TypeORM Connected Successfully"
        );

        console.log(
            "📁 Public:",
            publicDirectory
        );

        console.log(
            "🖼️ Images:",
            imagesDirectory
        );

        console.log(
            "🖼️ Image URL:",
            `http://localhost:${PORT}/images/<filename>`
        );


        app.listen(
            PORT,
            () => {

                console.log(
                    `🚀 Server Running at http://localhost:${PORT}`
                );

            }
        );

    })

    .catch(
        (err: Error) => {

            console.log(
                "❌ Database Connection Failed"
            );

            console.log(
                err.message
            );

        }
    );