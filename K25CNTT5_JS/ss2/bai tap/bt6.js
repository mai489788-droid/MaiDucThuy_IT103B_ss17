let book = prompt("nhạp tên sách:");
let userName = prompt("nhập tên người mượn:");
let status = prompt("tình trạng (có sẵn / đã mượn / không có sẵn)");
let card = prompt("Có thẻ thư viện không? (có / không):");
let days = Number(prompt("số ngày mượn:"));

if (status === "có sẵn") {
  if (card === "có") {
    console.log("chúc mừng, bạn có thể mượn sách này");
  } else {
    console.log("bạn không thể mượn sách nếu không có thẻ thư viện");
  }
} else if (status === "đã mượn") {
  if (days < 30) {
    if (card === "có") {
      console.log("sách đang được mượn, vui lòng đợi đến khi trả lại");
    } else {
      console.log("bạn không thể mượn sách nếu không có thẻ thư viện");
    }
  }
} else if (status === "không có sẵn") {
  console.log(
    "sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau",
  );
} else {
  console.log("thông tin không hợp lệ, vui lòng nhập lại");
}
