function xuLy() {
    let t = 0, s3 = 0, s2 = 0, s1 = 0, sg = 0, ps = 0;
    let run = true;

    while (run) {
        let ask = prompt("Có khiếu nại mới không? (có/không)");

        if (ask === "không") {
            run = false;
        } else if (ask === "có") {
            let name = prompt("Tên bạn đọc:");
            while (!name) {
                name = prompt("Không được để trống tên! Nhập lại:");
            }

            let id = prompt("Mã thẻ (có thể trống):");

            let typeIn = prompt("Loại (1: Khiếu nại, 2: Đề xuất, 3: Khen ngợi):");
            let type = Number(typeIn);
            while (type !== 1 && type !== 2 && type !== 3) {
                type = Number(prompt("Nhập lại loại (1, 2 hoặc 3):"));
            }

            let note = prompt("Nội dung:");
            t++;

            if (type === 1) {
                let lvIn = prompt("Mức độ (1: Nhẹ, 2: Trung bình, 3: Nghiêm trọng):");
                let lv = Number(lvIn);
                while (lv !== 1 && lv !== 2 && lv !== 3) {
                    lv = Number(prompt("Nhập lại mức độ (1, 2 hoặc 3):"));
                }

                if (lv === 3) {
                    console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
                    s3++;
                } else if (lv === 2) {
                    console.log("→ Ghi nhận xử lý trong ngày - Khiếu nại trung bình");
                    s2++;
                } else {
                    console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
                    s1++;
                }
            } else if (type === 2) {
                console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
                sg++;
            } else {
                console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
                ps++;
            }
        }
    }

    console.log("--- BAO CAO TONG HOP ---");
    console.log("Tổng số phản hồi: " + t);
    console.log("Khiếu nại nghiêm trọng: " + s3);
    console.log("Khiếu nại trung bình: " + s2);
    console.log("Khiếu nại nhẹ: " + s1);
    console.log("Đề xuất cải thiện: " + sg);
    console.log("Phản hồi tích cực: " + ps);
}