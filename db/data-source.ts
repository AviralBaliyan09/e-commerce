import "reflect-metadata";
import dotenv from "dotenv";
import { DataSource } from "typeorm";

import { User } from "../entities/User";
import { Product } from "../entities/Product";
import { Cart } from "../entities/Cart";
import { Order } from "../entities/Order";
import { OrderItem } from "../entities/OrderItem";
import { Wishlist } from "../entities/Wishlist";

dotenv.config();


export const AppDataSource = new DataSource({

    type:"postgres",

    host:process.env.DB_HOST,

    port:Number(process.env.DB_PORT),

    username:process.env.DB_USER,

    password:process.env.DB_PASSWORD,

    database:process.env.DB_DATABASE,

    synchronize:true,

    logging:true,

    entities:[
        User,
        Product,
        Cart,
        Order,
        OrderItem,
        Wishlist,
    ]

});