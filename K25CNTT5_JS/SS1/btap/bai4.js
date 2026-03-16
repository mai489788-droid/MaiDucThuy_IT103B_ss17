let nameBook = prompt("Nhập tên cuốn sách:");

let book_gốc = nameBook;
console.log("Tên Gốc: "+nameBook);

let book_viết_hoa = nameBook.toUpperCase();
console.log("Tên Hoa: "+book_viết_hoa);

let book_viết_thường = nameBook.toLocaleLowerCase();
console.log("Tên viết thường: "+book_viết_thường);
