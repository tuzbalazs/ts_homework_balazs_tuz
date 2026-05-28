"use strict";
// A rendelés osztály definíciója
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
var statusOfOrder;
(function (statusOfOrder) {
    statusOfOrder["new"] = "\u00DAj";
    statusOfOrder["inProgress"] = "Feldolgoz\u00E1s alatt";
    statusOfOrder["delivered"] = "Kisz\u00E1ll\u00EDtva";
})(statusOfOrder || (statusOfOrder = {}));
class Order {
    constructor(orderId, listOfProducts) {
        this.listOfProducts = [];
        this.orderId = orderId;
        this.listOfProducts = listOfProducts;
        this.status = statusOfOrder.new;
    }
    statusRefresh(newStatus) {
        this.status = newStatus;
    }
    getStatus() {
        return this.status;
    }
    summ() {
        let allAmmount = 0;
        for (let product of this.listOfProducts) {
            allAmmount += product.getPrice();
        }
        return allAmmount;
    }
    getOrderId() {
        return this.orderId;
    }
}
exports.Order = Order;
