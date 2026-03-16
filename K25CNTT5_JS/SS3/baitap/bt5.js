
    let total = 0;
    let done = 0;
    let fail = 0;
    let wait = 0;
    let run = true;

    while (run) {
        let ask = prompt("Có yêu cầu đặt mượn trước mới không? (có/không)");

        if (ask === "không") {
            run = false;
        } else if (ask === "có") {
            let name = prompt("Tên bạn đọc:");
            let id = prompt("Mã sách:");
            let title = prompt("Tên sách:");

            let dInput = prompt("Số ngày dự kiến chờ (>= 1):");
            let days = Number(dInput);
            while (isNaN(days) || days < 1) {
                dInput = prompt("Nhập lại số ngày chờ hợp lệ (>= 1):");
                days = Number(dInput);
            }

            let pInput = prompt("Ưu tiên (1: SV, 2: GV, 3: NV):");
            let pri = Number(pInput);
            while (pri !== 1 && pri !== 2 && pri !== 3) {
                pInput = prompt("Nhập lại ưu tiên (1, 2 hoặc 3):");
                pri = Number(pInput);
            }

            total++;

            if (days > 45) {
                console.log("Từ chối: Thời gian chờ quá lâu (>45 ngày)");
                fail++;
            } else if (pri === 3) {
                console.log("Đặt trước thành công - Ưu tiên đặc cách cao nhất");
                done++;
            } else if (pri === 2 && days <= 30) {
                console.log("Đặt trước thành công - Ưu tiên giảng viên/nghiên cứu");
                done++;
            } else if (pri === 1 && days <= 21) {
                console.log("Đặt trước thành công");
                done++;
            } else {
                console.log("Đặt trước tạm thời - Chờ xét duyệt thêm");
                wait++;
            }
        }
    }

    console.log("--- báo cáo ca làm vịev ---");
    console.log("Tổng số yêu cầu: " + total);
    console.log("Đặt thành công: " + done);
    console.log("Bị từ chối: " + fail);
    console.log("Chờ xét duyệt: " + wait);
