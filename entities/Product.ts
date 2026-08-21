import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
} from "typeorm";

import { User } from "./User";
import { Wishlist } from "./Wishlist";


@Entity("products")
export class Product {

    @PrimaryGeneratedColumn()
    id!: number;


    @Column()
    name!: string;


    @Column("numeric")
    price!: number;


    @Column()
    description!: string;


    @Column()
    stock!: number;


    @Column({
        type: "varchar",
        nullable: true,
    })
    image_url!: string | null;


    // ============================
    // Category
    // ============================

    @Column({
        type: "varchar",
        default: "Electronics",
    })
    category!: string;


    // ============================
    // Product Owner
    // ============================

    @ManyToOne(
        () => User,
        user => user.products,
        {
            onDelete: "CASCADE",
        }
    )
    user!: User;


    // ============================
    // Wishlist
    // ============================

    @OneToMany(
        () => Wishlist,
        wishlist => wishlist.product
    )
    wishlists!: Wishlist[];

}