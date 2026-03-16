
    let totalInput = prompt("Hôm nay có bao nhiêu lượt mượn sách?");
    let totalTurns = Number(totalInput);
    let count = 0;

    while (count < totalTurns) {
        count++;
        
        console.log("--- Lượt mượn thứ " + count + " ---");
        
        let userName = prompt("Tên người mượn:");
        let nameBook = prompt("Tên sách:");
        let dayInput = prompt("Số ngày mượn (từ 1 đến 30 ngày):");
        let borrowingDays = Number(dayInput);

        if (borrowingDays > 14) {
            console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        } else {
            console.log("Mượn thành công");
        }
    }

    console.log("Tổng số lượt mượn: " + totalTurns);
