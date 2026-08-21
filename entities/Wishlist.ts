import {
    Entity,
    PrimaryGeneratedColumn,
    ManyToOne,
    Unique,
} from "typeorm";

import { User } from "./User";
import { Product } from "./Product";


@Entity("wishlists")
@Unique(
    ["user", "product"]
)
export class Wishlist {

    @PrimaryGeneratedColumn()
    id!: number;


    // ============================
    // User
    // ============================

    @ManyToOne(
        () => User,
        user => user.wishlists,
        {
            onDelete: "CASCADE",
        }
    )
    user!: User;


    // ============================
    // Product
    // ============================

    @ManyToOne(
        () => Product,
        {
            onDelete: "CASCADE",
        }
    )
    product!: Product;

}