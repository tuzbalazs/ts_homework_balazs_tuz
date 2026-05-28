//A termék osztály definíciója
export class Product {
    protected ID: string;
    protected name: string;
    protected price: number;
    protected description?: string | null;

    constructor(ID: string, name: string, price: number, description: string | null) {
        this.ID = ID;
        this.name = name;
        this.price = price;
        this.description = description;
    }
    public getId(): string {
        return this.ID;
    }
    public getName(): string {
        return this.name;
    }
    public getPrice(): number {
        return this.price;
    }
}
