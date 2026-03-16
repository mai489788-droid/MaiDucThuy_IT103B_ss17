
    let totalChecked = 0;
    let lostCount = 0;
    let bookOn = 0;
    let bookTotal = 0;
    let book = 0;
    let isRunning = true;

    while (isRunning) {
        let ask = prompt("Tiếp tục kiểm kê sách tiếp theo? (có/không)");

        if (ask === "không") {
            isRunning = false;
        } else if (ask === "có") {
            let id = prompt("Nhập mã sách (không được để trống):");
            while (id === "" || id === null) {
                id = prompt("Mã sách không được để trống! Vui lòng nhập lại:");
            }

            let bookName = prompt("Nhập tên sách:");

            let quantityInput = prompt("Nhập số lượng thực tế (>= 0):");
            let quantity = Number(quantityInput);
            while (isNaN(quantity) || quantity < 0 || quantityInput === "") {
                quantityInput = prompt("Số lượng không hợp lệ! Vui lòng nhập lại số >= 0:");
                quantity = Number(quantityInput);
            }

            let statusInput = prompt("Nhập tình trạng (1 - Bình thường, 2 - Mất):");
            let status = Number(statusInput);
            while (status !== 1 && status !== 2) {
                statusInput = prompt("Tình trạng sai! Nhập 1 (Bình thường) hoặc 2 (Mất):");
                status = Number(statusInput);
            }

            totalChecked++;

            if (status === 2) {
                console.log("Kết quả: Sách mất");
                lostCount++;
            } else if (status === 1 && quantity === 0) {
                console.log("Kết quả: Sách hết (vẫn còn trong hệ thống)");
                bookOn++;
            } else if (status === 1 && quantity >= 10) {
                console.log("Kết quả: Sách tồn kho nhiều");
                bookTotal++;
            } else if (status === 1 && quantity >= 1 && quantity <= 9) {
                console.log("Kết quả: Sách tồn kho bình thường");
                book++;
            }
        }
    }

    console.log("--- BÁO CÁO KIỂM KÊ ---");
    console.log("Tổng số sách đã kiểm kê: " + totalChecked + " cuốn");
    console.log("Số sách mất: " + lostCount + " cuốn");
    console.log("Số sách hết hàng: " + bookOn + " cuốn");
    console.log("Số sách tồn kho nhiều: " + bookTotal + " cuốn");
    console.log("Số sách tồn bình thường: " + book + " cuốn");