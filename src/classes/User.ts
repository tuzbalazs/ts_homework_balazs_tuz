import { Book } from "./Book";
import { Library } from "./Library";

// A User osztály definiálása
export class User {
    constructor(
        public userId: number,
        public name: string,
        public email: string
    ) { }

    borrowBook(library: Library, bookId: number): Book | undefined {
        const bBook = library.findBookById(bookId);
        if (bBook) {
            library.removeBook(bookId);
        }
        return bBook;
    }
}