"use strict";
// A Felhasználói műveletek kezelése:
//Konstruktor a felhasználói fiók létrehozásához
//Rendelés leadása (létrehoz egy új Order példányt a kiválasztott termékekkel)
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_1 = require("../models/user");
const order_1 = require("../models/order");
class UserService {
    constructor(inventoryService) {
        this.users = [];
        this.inventoryService = inventoryService;
    }
    registerUser(userID, username, email) {
        const regUser = new user_1.User(userID, username, email);
        this.users.push(regUser);
        return regUser;
    }
    placeOrder(userID, productIds) {
        const user = this.users.find(u => u.getId() === userID);
        if (!user) {
            console.error(`User doesn't exist!`);
            return null;
        }
        const selectedProducts = [];
        for (const productId of productIds) {
            try {
                const foundProduct = this.inventoryService.searchProduct(productId);
                selectedProducts.push(foundProduct);
            }
            catch (error) {
                console.log(`Rendelési hiba: A ${productId} ID-jú termék nem található a készletben!`);
                return null;
            }
        }
        const order = new order_1.Order(this.generateOrderId(), selectedProducts);
        user.placeOrder(order);
        return order;
    }
    generateOrderId() {
        return `order-${Math.random().toString(36).substr(2, 9)}`;
    }
}
exports.UserService = UserService;
