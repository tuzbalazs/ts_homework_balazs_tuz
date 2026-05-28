"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
//A termék osztály definíciója
class Product {
    constructor(ID, name, price, description) {
        this.ID = ID;
        this.name = name;
        this.price = price;
        this.description = description;
    }
    getId() {
        return this.ID;
    }
    getName() {
        return this.name;
    }
    getPrice() {
        return this.price;
    }
}
exports.Product = Product;
