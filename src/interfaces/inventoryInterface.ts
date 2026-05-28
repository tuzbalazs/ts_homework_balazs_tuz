import { Product } from "../models/product";

export interface IInventory {
    addProduct(addProd: Product): void;
    removeProduct(removeProdById: string): void;
    searchProduct(searchProdById: string): Product;
    listAll(): Product[];
}