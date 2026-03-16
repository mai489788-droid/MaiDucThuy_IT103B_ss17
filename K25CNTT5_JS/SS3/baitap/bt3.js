    let successCount = 0;
    let failCount = 0;
    let status = true;

    while (status) {
        let ask = prompt("Có yêu cầu gia hạn mới không? (có/không)");

        if (ask === "không") {
            status = false;
        } 
        else if (ask === "có") {
            let readerName = prompt("Tên bạn đọc:");
            let bookTitle = prompt("Tên sách:");

            let currentInput = prompt("Số ngày đã mượn hiện tại:");
            let currentDays = Number(currentInput);
            while (isNaN(currentDays) || currentDays < 1) {
                currentInput = prompt("Nhập lại số ngày hiện tại (phải >= 1):");
                currentDays = Number(currentInput);
            }

            let extraInput = prompt("Số ngày muốn gia hạn thêm:");
            let extraDays = Number(extraInput);
            while (isNaN(extraDays) || extraDays < 1) {
                extraInput = prompt("Nhập lại số ngày muốn gia hạn (phải >= 1):");
                extraDays = Number(extraInput);
            }

            let totalDays = currentDays + extraDays;

            if (totalDays > 60) {
                console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
                failCount++;
            } 
            else if (currentDays > 45) {
                console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
                failCount++;
            } 
            else {
                console.log("Gia hạn thành công");
                successCount++;
            }
        }
    }

    console.log("--- THỐNG KÊ ---");
    console.log("Số lần gia hạn thành công: " + successCount);
    console.log("Số lần gia hạn không thành công: " + failCount);
