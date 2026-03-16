console.log("============================Phiếu Nhập Kho=========================");

let bookName= prompt("moi nhap tên sách").trim().toUpperCase();
console.log("Tên Sách: ",bookName);

let bookAuthor= prompt("mời nhập tên tác giả").toUpperCase();
console.log("Tác giả: "+bookAuthor);

let year = prompt("nhap nam san xuất");
console.log("Năm xuất bản: "+year);

let bookId= bookAuthor.trim().slice(0,3) + year+ "-" +(Math.floor(Math.random()*1000)+1);
console.log("Mã sách: ",bookId);

let price= prompt("nhập giá tiền 1 cuốn sách");

let quantity = prompt("số lượng nhập kho"); 

let bookYear = new Date().getFullYear()-year
console.log("Tuổi của sách: ",bookYear +" năm");

let total= quantity*price;
console.log(`Tổng giá trị: ${total}`+" VNĐ");

let bookShelf = Math.floor(Math.random()* 10)+1;
console.log("Ngăn kệ gới í: "+"Kệ số " + bookShelf);