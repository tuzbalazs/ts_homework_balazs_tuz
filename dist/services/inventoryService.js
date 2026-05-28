"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryService = void 0;
class InventoryService {
    constructor() {
        this.products = [];
    }
    addProduct(addProd) {
        this.products.push(addProd);
    }
    removeProduct(removeProdById) {
        this.products = this.products.filter(product => product.getId() !== removeProdById);
    }
    searchProduct(searchProdById) {
        const found = this.products.find(product => product.getId() === searchProdById);
        if (!found) {
            throw new Error(`A termék ezen az ID-n: ${searchProdById} nem található a készletben.`);
        }
        return found;
    }
    listAll() {
        return this.products;
    }
}
exports.InventoryService = InventoryService;
