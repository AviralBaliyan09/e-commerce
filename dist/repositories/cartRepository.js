"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("../db/data-source");
const Cart_1 = require("../entities/Cart");
const cartRepository = data_source_1.AppDataSource.getRepository(Cart_1.Cart);
const addToCart = async (user, product) => {
    const existing = await cartRepository.findOne({
        where: {
            user: {
                id: user.id
            },
            product: {
                id: product.id
            }
        }
    });
    if (existing) {
        existing.quantity += 1;
        return await cartRepository.save(existing);
    }
    const cart = cartRepository.create({
        user,
        product,
        quantity: 1
    });
    return await cartRepository.save(cart);
};
const getUserCart = async (userId) => {
    return await cartRepository.find({
        where: {
            user: {
                id: userId
            }
        }
    });
};
const updateQuantity = async (id, quantity) => {
    const cartItem = await cartRepository.findOne({
        where: {
            id
        }
    });
    if (!cartItem) {
        return null;
    }
    if (quantity <= 0) {
        return await cartRepository.delete(id);
    }
    cartItem.quantity = quantity;
    return await cartRepository.save(cartItem);
};
const removeCartItem = async (id) => {
    return await cartRepository.delete(id);
};
exports.default = {
    addToCart,
    getUserCart,
    removeCartItem,
    updateQuantity
};
