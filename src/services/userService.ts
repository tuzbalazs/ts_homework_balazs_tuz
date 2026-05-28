// A Felhasználói műveletek kezelése:
//Konstruktor a felhasználói fiók létrehozásához
//Rendelés leadása (létrehoz egy új Order példányt a kiválasztott termékekkel)

import { Product } from "../models/product";
import { User } from "../models/user";
import { Order } from "../models/order";
import { InventoryService } from "./inventoryService";

export class UserService {

    private users: User[] = [];
    private inventoryService: InventoryService;

    constructor(inventoryService: InventoryService) {
        this.inventoryService = inventoryService;
    }

    public registerUser(userID: string, username: string, email: string): User {
        const regUser = new User(userID, username, email);
        this.users.push(regUser);
        return regUser;
    }

    public placeOrder(userID: string, productIds: string[]): Order | null {
        const user = this.users.find(u => u.getId() === userID);
        if (!user) {
            console.error(`User doesn't exist!`);
            return null;
        }

        const selectedProducts: Product[] = [];

        for (const productId of productIds) {
            try {
                const foundProduct = this.inventoryService.searchProduct(productId);
                selectedProducts.push(foundProduct);
            } catch (error) {
                console.log(`Rendelési hiba: A ${productId} ID-jú termék nem található a készletben!`);
                return null;
            }
        }

        const order = new Order(this.generateOrderId(), selectedProducts);
        user.placeOrder(order);
        return order;
    }

    private generateOrderId(): string {
        return `order-${Math.random().toString(36).substr(2, 9)}`;
    }
}