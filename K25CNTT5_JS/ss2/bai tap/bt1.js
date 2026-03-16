let nameBook = prompt("Nhập tên sách:");
let userName = prompt("Nhập tên tác giả:");
let bookYear = Number(prompt("Nhập năm xuất bản:"));
let book = new Date().getFullYear();

if (bookYear === book) {
    console.log("Đây là sách mới!");
} else if (year - bookYear <= 5) {
    console.log("Sách khá mới");
} else {
    console.log("Sách đã cũ");
}