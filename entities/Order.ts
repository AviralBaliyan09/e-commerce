import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
    Index,
} from "typeorm";

import { User } from "./User";
import { OrderItem } from "./OrderItem";


@Entity("orders")
export class Order {

    // ==================================================
    // ORDER ID
    // ==================================================

    @PrimaryGeneratedColumn()
    id!: number;


    // ==================================================
    // CUSTOMER
    // ==================================================

    @ManyToOne(
        () => User,
        {
            onDelete: "CASCADE",
        }
    )
    user!: User;


    // ==================================================
    // TOTAL AMOUNT
    // ==================================================

    @Column({
        type: "numeric",
        precision: 12,
        scale: 2,
    })
    totalAmount!: number;


    // ==================================================
    // ORDER STATUS
    // ==================================================

    @Column({
        type: "varchar",
        default: "pending",
    })
    status!: string;


    // ==================================================
    // PAYMENT STATUS
    // ==================================================

    @Column({
        type: "varchar",
        default: "pending",
    })
    paymentStatus!: string;


    // ==================================================
    // RAZORPAY ORDER ID
    // ==================================================

    @Index({ unique: true })
    @Column({
        type: "varchar",
        nullable: true,
    })
    razorpayOrderId!: string | null;


    // ==================================================
    // RAZORPAY PAYMENT ID
    // ==================================================

    @Column({
        type: "varchar",
        nullable: true,
    })
    razorpayPaymentId!: string | null;


    // ==================================================
    // RAZORPAY SIGNATURE
    // ==================================================

    @Column({
        type: "varchar",
        nullable: true,
    })
    razorpaySignature!: string | null;


    // ==================================================
    // SHIPPING ADDRESS
    // ==================================================

    @Column({
        type: "text",
    })
    shippingAddress!: string;


    // ==================================================
    // ORDER ITEMS
    // ==================================================

    @OneToMany(
        () => OrderItem,
        orderItem => orderItem.order,
        {
            cascade: true,
        }
    )
    items!: OrderItem[];


    // ==================================================
    // CREATED AT
    // ==================================================

    @CreateDateColumn()
    createdAt!: Date;


    // ==================================================
    // UPDATED AT
    // ==================================================

    @UpdateDateColumn()
    updatedAt!: Date;

}