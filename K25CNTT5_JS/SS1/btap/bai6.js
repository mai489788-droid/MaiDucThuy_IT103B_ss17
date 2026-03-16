let nameBook= prompt("Nhập tên sách: ").trim().toUpperCase();
console.log("Tên Sách gốc: "+nameBook);

let idBook = prompt("Nhập thứ tự của sách trong thư viện");
let bookId = "LIB - " + nameBook + " - " + idBook;
console.log("MÃ sách sau chuẩn hóa:"+ bookId);