let isAuth = false;
let tries = 0;
let user, pass;

while (tries < 3) {
    user = prompt("Tài khoản:");
    pass = prompt("Mật khẩu:");

    if (user === "admin" && pass === "12345") {
        alert("Đăng nhập thành công!");
        isAuth = true;
        break;
    } else {
        tries++;
        alert("Sai thông tin! Còn " + (3 - tries) + " lần thử.");
    }
}

if (isAuth === false) {
    alert("Tài khoản đã bị khóa!");
} else {
    let opt;

    do {
        opt = Number(prompt(
            "===== MENU THƯ VIỆN =====\n" +
            "1. Phân loại mã sách\n" +
            "2. Sơ đồ kho sách\n" +
            "3. Dự toán phí bảo trì\n" +
            "4. Tìm mã may mắn\n" +
            "5. Thoát\n" +
            "Nhập lựa chọn:"
        ));

        switch (opt) {
            case 1:
                let total = 0;
                let even = 0;
                let odd = 0;

                alert("Nhập mã sách (0 để dừng)");
                while (true) {
                    let id = Number(prompt("Nhập mã:"));
                    if (id === 0) break;
                    total++;
                    if (id % 2 === 0) even++; else odd++;
                }
                console.log("Tổng: " + total + " | Chẵn: " + even + " | Lẻ: " + odd);
                break;

            case 2:
                let r = Number(prompt("Số hàng:"));
                let c = Number(prompt("Số cột:"));
                let line;

                console.log("--- SƠ ĐỒ KHO ---");
                for (let i = 1; i <= r; i++) {
                    line = "";
                    for (let j = 1; j <= c; j++) {
                        if (i === j) {
                            line += "* ";
                        } else {
                            line += "- ";
                        }
                    }
                    console.log(line);
                }
                break;

            case 3:
                let q = Number(prompt("Số lượng sách:"));
                let p = Number(prompt("Phí bảo trì/cuốn:"));
                let y = Number(prompt("Số năm:"));

                console.log("--- DỰ TOÁN CHI PHÍ ---");
                for (let i = 1; i <= y; i++) {
                    console.log("Năm " + i + ": " + (q * p));
                    p = p * 1.1;
                }
                break;

            case 4:
                let n = Number(prompt("Nhập giới hạn n:"));
                let cnt = 0;
                let list = "";

                for (let i = 1; i <= n; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        cnt++;
                        list += i + " ";
                    }
                }
                console.log("Mã may mắn: " + list);
                console.log("Tổng số mã: " + cnt);
                break;

            case 5:
                alert("Đã đăng xuất!");
                break;

            default:
                alert("Lựa chọn không hợp lệ!");
        }
    } while (opt !== 5);
}