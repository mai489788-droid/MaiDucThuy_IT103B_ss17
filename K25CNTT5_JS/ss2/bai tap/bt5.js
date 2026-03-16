let bookName = prompt("nhập tên sách:");

let status = prompt("nhập trạng thái (có sẵn   /   đã mượn)");

let lishYear = prompt("nhập năm xuất bản");

let currentYear = 2026;

let year = Number(lishYear);

let bookAge = currentYear - year;

if (status === "có sẵn" && bookAge <= 5) {
  console.log("cách này mới và có sẵn để mượn");
} else if (status === "đã mượn" && bookAge <= 10) {
  console.log("cách này đã mượn nhưng khá mới, có thể mượn lại sau");
} else if (status === "đã mượn" && bookAge >    10) {
  console.log("sách này đã mượn và khá cũ");
} else if (status === "có sẵn" && bookAge >   5) {
  console.log("sách này có sẵn nhưng đã lâu năm");
}
