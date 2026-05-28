"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userID, username, email) {
        this.userID = userID;
        this.username = username;
        this.email = email;
    }
    getId() {
        return this.userID;
    }
    placeOrder(order) {
        console.log(`${this.username} leadta a(z) ${order.getOrderId()} azonosítójú rendelést.`);
    }
}
exports.User = User;
