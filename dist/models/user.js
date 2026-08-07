"use strict";
// import pool from "../db/connection";
// interface User {
//     id:number;
//     name:string;
//     email:string;
//     password:string;
// }
// // Create User
// const createUser = async (
//     name:string,
//     email:string,
//     password:string
// ): Promise<User> => {
//     const result = await pool.query<User>(
//         `INSERT INTO users
//         (name,email,password)
//         VALUES($1,$2,$3)
//         RETURNING *`,
//         [name,email,password]
//     );
//     return result.rows[0];
// };
// // Find User By Email
// const findUserByEmail = async (
//     email:string
// ): Promise<User | undefined> => {
//     const result = await pool.query<User>(
//         "SELECT * FROM users WHERE email=$1",
//         [email]
//     );
//     return result.rows[0];
// };
// // Find User By ID
// const findUserById = async (
//     id:number
// ): Promise<User | undefined> => {
//     const result = await pool.query<User>(
//         "SELECT * FROM users WHERE id=$1",
//         [id]
//     );
//     return result.rows[0];
// };
// export default {
//     createUser,
//     findUserByEmail,
//     findUserById
// };
