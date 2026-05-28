// A Készletkezelő logika
import { Product } from "../models/product";
import { IInventory } from "../interfaces/inventoryInterface";

export class InventoryService implements IInventory {

    private products: Product[] = [];


    public addProduct(addProd: Product): void {
        this.products.push(addProd);
    }

    public removeProduct(removeProdById: string): void {
        this.products = this.products.filter(product => product.getId() !== removeProdById);
    }

    public searchProduct(searchProdById: string): Product {
        const found = this.products.find(product => product.getId() === searchProdById);

        if (!found) {
            throw new Error(`A termék ezen az ID-n: ${searchProdById} nem található a készletben.`);
        }
        return found;
    }

    public listAll(): Product[] {
        return this.products;
    }
}