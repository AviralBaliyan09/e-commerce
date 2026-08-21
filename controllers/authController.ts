import argon2 from "argon2";
import { Request, Response } from "express";

import userRepository from "../repositories/userRepository";



interface RegisterBody {

    name:string;
    email:string;
    password:string;
    confirmPassword:string;

}



interface LoginBody {

    email:string;
    password:string;

}





// Show Register Page

const showRegister = (

    _req:Request,

    res:Response

):void => {


    res.render("register");


};






// Register User

const registerUser = async (

    req:Request,

    res:Response

):Promise<void> => {


    try{


        const {

            name,
            email,
            password,
            confirmPassword


        }:RegisterBody = req.body;




        if(password !== confirmPassword){


            req.flash(
                "error",
                "Passwords do not match"
            );


            res.redirect("/register");

            return;

        }






        const existingUser =
            await userRepository.findUserByEmail(email);





        if(existingUser){


            req.flash(
                "error",
                "Email already exists"
            );


            res.redirect("/register");

            return;

        }







        const hashedPassword =
            await argon2.hash(

                password,

                {
                    type:argon2.argon2id
                }

            );







        const newUser =
            await userRepository.createUser(

                name,

                email,

                hashedPassword

            );







        req.session.user = {


            id:newUser.id,

            name:newUser.name,

            email:newUser.email,

            role:newUser.role


        };






        req.flash(

            "success",

            "Registration successful. Please login."

        );





        res.redirect("/login");



    }
    catch(err:unknown){


        console.log(err);



        req.flash(

            "error",

            "Registration failed"

        );



        res.redirect("/register");


    }


};




const registerUserApi = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const {
            name,
            email,
            password,
            confirmPassword,
        }: RegisterBody = req.body;


        // ============================
        // Basic Validation
        // ============================

        if (
            !name ||
            !email ||
            !password ||
            !confirmPassword
        ) {

            res.status(400).json({
                message: "All fields are required",
            });

            return;

        }


        // ============================
        // Password Match
        // ============================

        if (password !== confirmPassword) {

            res.status(400).json({
                message: "Passwords do not match",
            });

            return;

        }


        // ============================
        // Existing User
        // ============================

        const existingUser =
            await userRepository.findUserByEmail(
                email
            );


        if (existingUser) {

            res.status(409).json({
                message: "Email already exists",
            });

            return;

        }


        // ============================
        // Hash Password
        // ============================

        const hashedPassword =
            await argon2.hash(
                password,
                {
                    type: argon2.argon2id,
                }
            );


        // ============================
        // Create User
        // ============================

        const newUser =
            await userRepository.createUser(
                name,
                email,
                hashedPassword
            );


        // ============================
        // Response
        // ============================

        res.status(201).json({

            message:
                "Registration successful",

            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
            },

        });

    }
    catch (err: unknown) {

        console.error(
            "Registration API error:",
            err
        );


        res.status(500).json({

            message:
                "Registration failed",

        });

    }

};




// Show Login

const showLogin = (

    req:Request,
    res:Response

):void => {


    if(req.query.logout){

        req.flash(
            "success",
            "Logged out successfully"
        );

    }


    res.render("login");


};









// Login User

// Login User

const loginUser = async (

    req:Request,
    res:Response

):Promise<void> => {


    try{


        const {
            email,
            password

        }:LoginBody = req.body;



        const user =
            await userRepository.findUserByEmail(email);



        if(!user){

            req.flash(
                "error",
                "Invalid email or password"
            );

            return res.redirect("/login");

        }



        const isMatch =
            await argon2.verify(
                user.password,
                password
            );



        if(!isMatch){

            req.flash(
                "error",
                "Invalid email or password"
            );

            return res.redirect("/login");

        }




        req.session.user = {

            id:user.id,

            name:user.name,

            email:user.email,

            role:user.role

        };



        if(user.role === "admin"){

            req.flash(
                "success",
                "Welcome Admin"
            );

            return res.redirect("/admin");

        }



        req.flash(
            "success",
            "Login successful"
        );


        return res.redirect("/products");


    }
    catch(err:unknown){


        console.log(err);


        req.flash(
            "error",
            "Login failed"
        );


        return res.redirect("/login");


    }


};








// Logout

// Logout

const logoutUser = (

    req:Request,
    res:Response

):void => {


    req.session.destroy((err)=>{


        if(err){

            console.log(err);

            req.flash(
                "error",
                "Logout failed"
            );

            res.redirect("/products");

            return;

        }


        res.clearCookie(
            "connect.sid"
        );


        // create new session for flash message
        req.session = null as any;


        res.redirect(
            "/login?logout=true"
        );


    });


};



// Get Current Logged In User

const getCurrentUser = (
    req: Request,
    res: Response
): void => {

    // User logged in nahi hai
    if (!req.session.user) {

        res.status(401).json({
            message: "Not authenticated"
        });

        return;
    }


    // User logged in hai
    res.status(200).json({

        user: req.session.user

    });

};



export default {


    showRegister,

    registerUser,

    registerUserApi,

    showLogin,

    loginUser,

    logoutUser,

    getCurrentUser


};