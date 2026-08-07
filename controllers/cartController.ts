import { Request, Response } from "express";

import cartRepository from "../repositories/cartRepository";
import productRepository from "../repositories/productRepository";


// Add Product To Cart

const addToCart = async(
    req: Request,
    res: Response
): Promise<void> => {

    try {

        const userId = req.session.user?.id;

        if(!userId){

            req.flash(
                "error",
                "Please login first"
            );

            res.redirect("/login");

            return;
        }


        const productId =
            Number(req.params.id);



        const product =
            await productRepository.findProductById(
                productId
            );



        if(!product){

            req.flash(
                "error",
                "Product not found"
            );

            res.redirect("/products");

            return;
        }



        await cartRepository.addToCart(
            {
                id:userId
            },
            product
        );



        req.flash(
            "success",
            "Product added to cart"
        );


        res.redirect("/products");


    }
    catch(err:unknown){

        console.log(err);


        req.flash(
            "error",
            "Unable to add product to cart"
        );


        res.redirect("/products");

    }

};




// Show Cart

const showCart = async(
    req:Request,
    res:Response
):Promise<void>=>{


    try{


        const userId =
            req.session.user?.id;



        if(!userId){

            res.redirect("/login");

            return;

        }



        const cart =
            await cartRepository.getUserCart(
                userId
            );



        res.render(
            "cart",
            {
                cart,
                user:req.session.user
            }
        );


    }
    catch(err:unknown){


        console.log(err);


        res.send(
            "Unable to load cart"
        );


    }


};


const updateCartQuantity = async(
    req:Request,
    res:Response
):Promise<void>=>{


    try{


        const id =
            Number(req.params.id);


        const {
            action
        } = req.body;



        const cart =
            await cartRepository.getUserCart(
                req.session.user!.id
            );



        const item =
            cart.find(
                item=>item.id === id
            );



        if(!item){

            req.flash(
                "error",
                "Cart item not found"
            );

            res.redirect("/cart");

            return;

        }



        let quantity =
            item.quantity;



        if(action === "increase"){

            quantity++;

        }


        if(action === "decrease"){

            quantity--;

        }



        await cartRepository.updateQuantity(
            id,
            quantity
        );



        res.redirect("/cart");


    }
    catch(err){

        console.log(err);

        res.redirect("/cart");

    }

};

// Remove Cart Item

const removeCartItem = async(
    req:Request,
    res:Response
):Promise<void>=>{


    try{


        const id =
            Number(req.params.id);



        await cartRepository.removeCartItem(
            id
        );


        req.flash(
            "success",
            "Item removed from cart"
        );


        res.redirect("/cart");


    }
    catch(err:unknown){


        console.log(err);


        req.flash(
            "error",
            "Unable to remove item"
        );


        res.redirect("/cart");


    }


};



export default {

    addToCart,

    showCart,

    removeCartItem,

    updateCartQuantity

};