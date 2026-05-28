// A felhasználó osztály definíciója
import { Order } from "./order";

export class User {
    private userID: string;
    private username: string;
    private email: string;

    constructor(userID: string, username: string, email: string) {
        this.userID = userID;
        this.username = username;
        this.email = email;
    }

    public getId(): string {
        return this.userID;
    }

    public placeOrder(order: Order): void {
        console.log(`${this.username} leadta a(z) ${order.getOrderId()} azonosítójú rendelést.`);
    }
}