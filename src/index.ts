import { User } from "./classes/User";
import { Book } from "./classes/Book";
import { Library } from "./classes/Library";

console.log('Üdvözlünk a Könyvtárunkban!');

const book_1 = new Book(1, "Lord Of The Rings", "J. R. R. Tolkien", 7.990);
const book_2 = new Book(2, "A Legyek Ura", "William Golding", 4.990);
const book_3 = new Book(3, "Egri Csillagok", "Gárdonyi Géza", 6.990);



const user_1 = new User(2343, "Nagy Elek", "elek.nagy@gmail.com");
const user_2 = new User(2243, "Kis Péter", "peter.kis@gmail.com");

const lib = new Library();
lib.addBook(book_1);
lib.addBook(book_2);
lib.addBook(book_3);

//kilistázás:
console.log("kilistázás");
lib.listAllBooks();
//Kölcsönzés:
console.log("Kölcsönzés");

user_1.borrowBook(lib, 1)

console.log("kilistázás a kölcsönzés után");
lib.listAllBooks();

user_2.borrowBook(lib, 2)

lib.listAllBooks();