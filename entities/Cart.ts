import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from "typeorm";

import { User } from "./User";
import { Product } from "./Product";


@Entity("cart")
export class Cart {

    @PrimaryGeneratedColumn()
    id!: number;


    @ManyToOne(
        () => User,
        user => user.carts,
        {
            onDelete: "CASCADE",
        }
    )
    @JoinColumn()
    user!: User;


    @ManyToOne(
        () => Product,
        {
            eager: true,
            onDelete: "CASCADE",
        }
    )
    @JoinColumn()
    product!: Product;


    @Column({
        default: 1,
    })
    quantity!: number;

}