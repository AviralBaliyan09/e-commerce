import { AppDataSource } from "../db/data-source";
import { User } from "../entities/User";

const userRepository =
    AppDataSource.getRepository(User);


// Create User
const createUser = async (
    name:string,
    email:string,
    password:string,
    role:string = "customer"
):Promise<User> => {

    const user = userRepository.create({

        name,
        email,
        password,
        role

    });

    return await userRepository.save(user);

};


// Find User By Email
const findUserByEmail = async (
    email:string
):Promise<User | null> => {

    return await userRepository.findOne({

        where:{
            email
        }

    });

};


// Find User By ID
const findUserById = async (
    id:number
):Promise<User | null> => {

    return await userRepository.findOne({

        where:{
            id
        }

    });

};


// Find All Users For Admin
const findAllUsers = async ():Promise<User[]> => {

    return await userRepository.find({

        order:{
            id:"ASC"
        }

    });

};


// Delete User
const deleteUser = async (
    id:number
):Promise<void> => {

    await userRepository.delete(id);

};


// Update User Role
const updateUserRole = async (

    id:number,

    role:string

):Promise<User | null> => {


    const user = await userRepository.findOne({

        where:{
            id
        }

    });


    if(!user){

        return null;

    }


    user.role = role;


    return await userRepository.save(user);

};



export default {

    createUser,

    findUserByEmail,

    findUserById,

    findAllUsers,

    deleteUser,

    updateUserRole

};