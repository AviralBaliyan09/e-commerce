import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    OneToMany
} from "typeorm";

import { Product } from "./Product";
import { Cart } from "./Cart";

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

}