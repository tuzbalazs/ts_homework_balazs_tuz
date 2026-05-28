// A rendelés osztály definíciója

import { Product } from "./product";

enum statusOfOrder {
    new = "Új",
    inProgress = "Feldolgozás alatt",
    delivered = "Kiszállítva"
}

export class Order {
    private orderId: string;
    private listOfProducts: Product[] = [];
    private status: statusOfOrder;

    constructor(orderId: string, listOfProducts: Product[]) {
        this.orderId = orderId;
        this.listOfProducts = listOfProducts;
        this.status = statusOfOrder.new;
    }
    public statusRefresh(newStatus: statusOfOrder): void {
        this.status = newStatus;
    }

    public getStatus(): statusOfOrder{
        return this.status;
    }

    public summ(): number {
        let allAmmount = 0;
        for (let product of this.listOfProducts) {
            allAmmount += product.getPrice();
        }
        return allAmmount;
    }
    
    public getOrderId(): string {
        return this.orderId;
    }
}
