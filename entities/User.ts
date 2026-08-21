import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from "typeorm";

import { Product } from "./Product";
import { Cart } from "./Cart";
import { Order } from "./Order";
import { Wishlist } from "./Wishlist";

@Entity("users")
export class User {


    @PrimaryGeneratedColumn()
    id!:number;


    @Column()
    name!:string;


    @Column({
        unique:true
    })
    email!:string;


    @Column()
    password!:string;


    @Column({
        default:"customer"
    })
    role!:string;


    @OneToMany(
        ()=>Product,
        product=>product.user
    )
    products!:Product[];

    @OneToMany(
    ()=>Cart,
    cart=>cart.user
    )
    carts!:Cart[];

    @OneToMany(
    () => Order,
    order => order.user
    )
    orders!: Order[];

    @OneToMany(
    () => Wishlist,
    wishlist => wishlist.user
    )
    wishlists!: Wishlist[];

}