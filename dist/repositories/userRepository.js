"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../db/data-source");
const User_1 = require("../entities/User");
const userRepository = data_source_1.AppDataSource.getRepository(User_1.User);
// Create User
const createUser = async (name, email, password, role = "customer") => {
    const user = userRepository.create({
        name,
        email,
        password,
        role
    });
    return await userRepository.save(user);
};
// Find User By Email
const findUserByEmail = async (email) => {
    return await userRepository.findOne({
        where: {
            email
        }
    });
};
// Find User By ID
const findUserById = async (id) => {
    return await userRepository.findOne({
        where: {
            id
        }
    });
};
// Find All Users For Admin
const findAllUsers = async () => {
    return await userRepository.find({
        order: {
            id: "ASC"
        }
    });
};
// Delete User
const deleteUser = async (id) => {
    await userRepository.delete(id);
};
// Update User Role
const updateUserRole = async (id, role) => {
    const user = await userRepository.findOne({
        where: {
            id
        }
    });
    if (!user) {
        return null;
    }
    user.role = role;
    return await userRepository.save(user);
};
exports.default = {
    createUser,
    findUserByEmail,
    findUserById,
    findAllUsers,
    deleteUser,
    updateUserRole
};
