import { AppDataSource } from "../db/data-source";

import { Cart } from "../entities/Cart";


const cartRepository =
AppDataSource.getRepository(Cart);



const addToCart = async(
    user:any,
    product:any
)=>{


    const existing =
    await cartRepository.findOne({

        where:{
            user:{
                id:user.id
            },
            product:{
                id:product.id
            }
        }

    });



    if(existing){

        existing.quantity += 1;

        return await cartRepository.save(existing);

    }



    const cart =
    cartRepository.create({

        user,

        product,

        quantity:1

    });



    return await cartRepository.save(cart);

};



const getUserCart = async(
    userId:number
)=>{


    return await cartRepository.find({

        where:{
            user:{
                id:userId
            }
        }

    });


};

const updateQuantity = async(
    id:number,
    quantity:number
)=>{

    const cartItem =
        await cartRepository.findOne({
            where:{
                id
            }
        });


    if(!cartItem){
        return null;
    }


    if(quantity <= 0){

        return await cartRepository.delete(id);

    }


    cartItem.quantity = quantity;


    return await cartRepository.save(cartItem);

};

const removeCartItem = async(
    id:number
)=>{

    return await cartRepository.delete(id);

};



export default {

    addToCart,

    getUserCart,

    removeCartItem,

    updateQuantity

};