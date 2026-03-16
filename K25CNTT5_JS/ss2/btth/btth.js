/*nhập thong tin vào các biến 
*/
let userName= prompt("mời bạn nhập tên người dùng");
let role= prompt("mời nhập vai trờ admin||student||guest").toLowerCase();
let acccount_blance = prompt("mời nhập số dư tài khoản ");
let card_status = ("mời bạn nhập trạng thái thẻ");
let date = prompt("nhập số ngày quá hạn trả sách ");

// 2. kiểm tra quyền truy cập dựa vào biến vai trò 
if(role=="admin"){
    console.log(`chào ${role}bạn có toàn quyền truy cập hệ thống !`);
} else if(role=="student") {
    console.log(`chào${role} bạn có thể mượn sách`);
} else if(role==("guest")) {
    console.log(`chào${role} bạn chỉ có thể đọc sách tại chỗ`);
} else{
    console.log("lỗi vai trò ")
}

// 3. kiểm tra điều kiện mượn sách 
let check = userName!=null && (role=="admin"|| role=="student")&& acccount_blance>0&& card_status==true;
if(check){
    console.log("đủ điều kiện mượn sách")
}else{
    console.log("không đủ điều kiện ");
}

// tính phí trả sách dựa vào ngày quá hạn
if(date==0){
    console.log("cảm ơn bạn đã trả đúng hạn");
}else if(date >= && date <= 5) {
    console.log("")
}