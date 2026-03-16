
/* 
    CÂU ĐIỀU KIỆN 
    1. IF-ELSE
*/
let name = 19;

/* chỉ cần giá trị biểu thức là TRUTHY */
if (0)
    console.log("đủ tuổi xem phim ");
else {
    console.log("đủ tuổi xem phim "); 

let day = +prompt("mời nhập ngày trong tuần ");
if (day == 2) {
    console.log("ngày thứ 2");
} else if (day == 3) {
    console.log("ngày thứ 3");
          } else if (day == 4) {
    console.log("ngày thứ 4");
}

let number = 17;               // FIX: 'letnumber' -> 'let number'
if (number > 5) {              // FIX: '&gt;' -> '>'
    if (number % 4 == 0) {
        if (number) {
            /*  */// (giữ nguyên cấu trúc: khối if rỗng là hợp lệ về cú pháp)
        }
    }
}                               // FIX: bổ sung dấu ngoặc đóng còn thiếu

let month = +prompt("mời bạn nhập ngày tháng trong năm "); // FIX: ép số để so khớp với case
switch (month) {
    case 2:
        console.log("tháng 2 có 28 || 29"); // FIX: gộp '||' không ảnh hưởng logic
        break;
    case 3:
        console.log("tháng 4 có 30 ngay");
        break;
        console.log("thang khong ton ai trong nam");
    default:
        break;
}