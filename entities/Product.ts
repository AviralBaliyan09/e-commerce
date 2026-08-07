import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne
} from "typeorm";

import { User } from "./User";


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
        type:"varchar",
        nullable:true
    })
    image_url!: string | null;



    @ManyToOne(
        ()=>User,
        user=>user.products,
        {
            onDelete:"CASCADE"
        }
    )
    user!: User;

}