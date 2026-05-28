import { Book } from "../classes/Book";

// Az ILibrary interface definiálása
export interface ILibrary {
    books: Book[];
    addBook(book: Book): void;
    findBookById(id: number): Book | undefined;
    removeBook(id: number): void;
    listAllBooks(): void;
}