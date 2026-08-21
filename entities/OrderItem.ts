import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
} from "typeorm";

import { Order } from "./Order";
import { Product } from "./Product";


@Entity("order_items")
export class OrderItem {

    @PrimaryGeneratedColumn()
    id!: number;


    // ============================
    // Order
    // ============================

    @ManyToOne(
        () => Order,
        order => order.items,
        {
            onDelete: "CASCADE",
        }
    )
    order!: Order;


    // ============================
    // Product
    // ============================

    @ManyToOne(
        () => Product,
        {
            onDelete: "SET NULL",
            nullable: true,
        }
    )
    product!: Product | null;


    // ============================
    // Product Name Snapshot
    // ============================

    @Column()
    productName!: string;


    // ============================
    // Price Snapshot
    // ============================

    @Column("numeric")
    price!: number;


    // ============================
    // Quantity
    // ============================

    @Column()
    quantity!: number;

}