let password = prompt("mời bạn nhập mật khẩu");
let count = 0;
let flag = false;

if (password === "admin123") {
    flag = true;
}

while (password !== "admin123") {
    count++;
    if (count === 3) {
        break;
    }
    password = prompt(`mật khẩu chưa đúng, nhập lại (còn ${3 - count} lần):`);
    
    if (password === "admin123") {
        flag = true;
    }
}

if (flag) {
    let choose;
   let sum = 0;
   console.log("chào admin mời bạn mượn chức năng");
   let number_lock
   