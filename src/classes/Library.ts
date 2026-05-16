import { Book } from "./Book";
import { ILibrary } from "../interfaces/ILibrary";

// A Library osztály definiálása és az ILibrary interface implementálása
export class Library implements ILibrary {
    // Típussal ellátott tömb a könyveknek
    public books: Book[] = [];
    constructor() {
        // A tömböt már fent inicializáltuk, de maradhat üresen a konstruktor
    }
    // A létrehozott tömbbe (könyvtárba) gyűjtöm az összes könyvet
    addBook(book: Book): void {
        this.books.push(book);
    }
    // Id egyezés alapján "könyv" elemet keresek (visszatérési érték Book vagy undefined)
    findBookById(id: number): Book | undefined {
        return this.books.find(b => b.id === id);
    }
    // Id egyezés alapján történő törlés filter segítségével
    removeBook(id: number): void {
        this.books = this.books.filter(b => b.id !== id);
    }
    // A már elemekkel feltöltött books tömb kilistázása
    listAllBooks(): void {
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. Könyv - Cím: ${book.title}, Szerző: ${book.author}, Ár: ${book.price} Ft (ID: ${book.id})`);
        });
    }
}