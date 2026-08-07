import { Request, Response } from "express";

import productRepository from "../repositories/productRepository";
import userRepository from "../repositories/userRepository";


interface MulterRequest extends Request {

    file?: Express.Multer.File;

}



// Show Products

const showProducts = async (
    req: Request,
    res: Response
): Promise<void> => {

    try {


        const products =
            await productRepository.findAllProducts();



        res.render(
            "products",
            {
                products,
                user: req.session.user
            }
        );


    }
    catch(err){


        console.log(err);


        req.flash(
            "error",
            "Error fetching products"
        );


        res.redirect("/");


    }

};





// Show Add Product

const showAddProduct = (
    _req: Request,
    res: Response
): void => {


    res.render(
        "addProduct"
    );


};






// Add Product

const addProduct = async (
    req: MulterRequest,
    res: Response
): Promise<void> => {


    try{


        const {

            name,
            price,
            description,
            stock

        } = req.body;



        const image_url =
            req.file?.filename ?? null;



        const userId =
            req.session.user?.id;



        if(!userId){


            req.flash(
                "error",
                "Please login first"
            );


            res.redirect("/login");

            return;

        }



        const user =
            await userRepository.findUserById(
                userId
            );



        if(!user){


            req.flash(
                "error",
                "User not found"
            );


            res.redirect("/products");

            return;

        }




        await productRepository.createProduct({

            name,

            price,

            description,

            stock,

            image_url,

            user

        });



        req.flash(
            "success",
            "Product added successfully"
        );



        res.redirect("/products");



    }
    catch(err){


        console.log(err);



        req.flash(
            "error",
            "Error adding product"
        );



        res.redirect("/add-product");


    }

};







// Show Edit Product

const showEditProduct = async (
    req: Request,
    res: Response
): Promise<void> => {


    try{


        const id =
            Number(req.params.id);



        const product =
            await productRepository.findProductById(id);



        if(!product){


            req.flash(
                "error",
                "Product not found"
            );


            res.redirect("/products");

            return;

        }




        if(
            product.user.id !== req.session.user?.id
        ){


            req.flash(
                "error",
                "You cannot edit this product"
            );


            res.redirect("/products");

            return;

        }



        res.render(
            "editProduct",
            {
                product
            }
        );



    }
    catch(err){


        console.log(err);


        req.flash(
            "error",
            "Error loading product"
        );


        res.redirect("/products");


    }

};







// Update Product

const updateProduct = async (
    req: Request,
    res: Response
): Promise<void> => {


    try{


        const id =
            Number(req.params.id);



        const product =
            await productRepository.findProductById(id);



        if(
            !product ||
            product.user.id !== req.session.user?.id
        ){


            req.flash(
                "error",
                "You cannot update this product"
            );


            res.redirect("/products");

            return;

        }




        const {

            name,

            price,

            description,

            stock

        } = req.body;




        await productRepository.updateProduct(

            id,

            {
                name,
                price,
                description,
                stock
            }

        );



        req.flash(
            "success",
            "Product updated successfully"
        );



        res.redirect("/products");



    }
    catch(err){


        console.log(err);



        req.flash(
            "error",
            "Error updating product"
        );



        res.redirect("/products");


    }

};







// Delete Product

const deleteProduct = async (
    req: Request,
    res: Response
): Promise<void> => {


    try{


        const id =
            Number(req.params.id);



        const product =
            await productRepository.findProductById(id);




        if(
            !product ||
            product.user.id !== req.session.user?.id
        ){


            req.flash(
                "error",
                "You cannot delete this product"
            );


            res.redirect("/products");

            return;

        }





        await productRepository.deleteProduct(id);




        req.flash(
            "success",
            "Product deleted successfully"
        );




        res.redirect("/products");



    }
    catch(err){


        console.log(err);



        req.flash(
            "error",
            "Error deleting product"
        );



        res.redirect("/products");


    }

};






export default {

    showProducts,

    showAddProduct,

    addProduct,

    showEditProduct,

    updateProduct,

    deleteProduct

};