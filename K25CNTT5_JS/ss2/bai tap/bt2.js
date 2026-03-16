let quantity = Number(prompt("Nhập số lượng sách trong thư viện: "));
while (isNaN(quantity) || quantity < 0) {
  quantity = Number(prompt("Vui lòng nhập lại số lượng hợp lệ: "));
}
if (quantity < 10) {
  console.log("Thư viện có ít sách");
} else if (quantity <= 20) {
  console.log("Thư viện có số lượng sách vừa đủ");
} else {
  console.log("Thư viện có nhiều sách roi");
}
