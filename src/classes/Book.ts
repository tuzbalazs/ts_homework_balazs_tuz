// A Book osztály definiálása
export class Book {
    constructor(
        public id: number,
        public title: string,
        public author: string,
        public price: number
    ) {
        console.log(`Új könyv jött létre: ${this.title}, írta: ${this.author}. 
        A ${this.title} ára: ${this.price}, ${this.id} id azonosítószámon.`);
    }
}