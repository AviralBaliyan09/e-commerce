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

dotenv.config();


const app: express.Application = express();



// =====================
// View Engine
// =====================

app.set(
    "view engine",
    "ejs"
);


app.set(
    "views",
    path.join(__dirname, "../views")
);




// =====================
// Static Files
// =====================

app.use(
    express.static(
        path.join(__dirname, "../public")
    )
);




// =====================
// Body Parser
// =====================

app.use(
    express.urlencoded({
        extended:true
    })
);


app.use(
    express.json()
);




// =====================
// Session
// =====================

app.use(
    session({

        secret:
            process.env.SESSION_SECRET || "secret-key",

        resave:false,

        saveUninitialized:false,

        cookie:{

            maxAge:
                1000 * 60 * 60 * 24,

            httpOnly:true

        }

    })
);





// =====================
// Flash Messages
// =====================

app.use(
    flash()
);



app.use(
    (
        req:express.Request,
        res:express.Response,
        next:express.NextFunction

    )=>{


        res.locals.success =
            req.flash("success");


        res.locals.error =
            req.flash("error");


        res.locals.info =
            req.flash("info");



        next();

    }
);





// =====================
// Routes
// =====================


app.use(
    "/",
    authRoutes
);


app.use(
    "/",
    productRoutes
);

app.use("/", cartRoutes);

app.use(
    "/",
    adminRoutes
);



// Home Route

app.get(
    "/",
    (
        _req:express.Request,
        res:express.Response

    )=>{


        res.render("home");


    }
);







// =====================
// Server
// =====================


const PORT:number =
    Number(process.env.PORT) || 3000;






AppDataSource.initialize()

.then(()=>{


    console.log(
        "✅ TypeORM Connected Successfully"
    );



    app.listen(
        PORT,
        ()=>{


            console.log(
                `🚀 Server Running at http://localhost:${PORT}`
            );


        }
    );


})


.catch(
    (err:Error)=>{


        console.log(
            "❌ Database Connection Failed"
        );


        console.log(
            err.message
        );


    }
);