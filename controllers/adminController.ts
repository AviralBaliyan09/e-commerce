import { Request, Response } from "express";

import userRepository from "../repositories/userRepository";
import productRepository from "../repositories/productRepository";



// Admin Dashboard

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


    }
    catch(err: unknown){

        console.log(err);


        req.flash(
            "error",
            "Unable to load dashboard"
        );


        res.redirect("/login");

    }

};





// Show All Users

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


    }
    catch(err: unknown){


        console.log(err);


        req.flash(
            "error",
            "Error loading users"
        );


        res.redirect("/admin");


    }

};







// Update User Role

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


    }
    catch(err: unknown){


        console.log(err);



        req.flash(
            "error",
            "Unable to update user role"
        );



        res.redirect(
            "/admin/users"
        );


    }

};







// Delete User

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


    }
    catch(err: unknown){


        console.log(err);



        req.flash(
            "error",
            "Unable to delete user"
        );



        res.redirect(
            "/admin/users"
        );


    }

};





export default {

    dashboard,

    showUsers,

    updateRole,

    deleteUser

};
