let nameBook = prompt("Nhập tên sách: ");
console.log("Sách: "+nameBook);

let yearBook = prompt("Nhập Năm xuất bản sách: ");
console.log("Năm suất bản: "+yearBook);

let bookYear = new Date().getFullYear()-yearBook;
console.log("Tuổi của sách: "+ bookYear +"Năm");
