let totalDay = prompt("Hôm nay có bao nhiêu lượt trả sách?");
  let totalTurns = Number(totalDay);

  // Sửa lỗi: Kiểm tra nếu số lượt trả không hợp lệ thì bắt nhập lại
  while (isNaN(totalTurns) || totalTurns < 1) {
    totalDay = prompt("Số lượt trả không hợp lệ! Vui lòng nhập lại số nguyên dương:");
    totalTurns = Number(totalDay);
  }

  let count = 0;
  let lateCount = 0;

  while (count < totalTurns) {
    count++;
    console.log("--- Lượt trả thứ " + count + " ---");

    let borrowerName = prompt("Tên người trả:");
    let bookTitle = prompt("Tên sách:");

    let daysInput = prompt("Số ngày đã mượn thực tế:");
    let actualDays = Number(daysInput);

    while (isNaN(actualDays) || actualDays < 1) {
      daysInput = prompt("Số ngày không hợp lệ! Vui lòng nhập lại (phải >= 1):");
      actualDays = Number(daysInput);
    }

    if (actualDays <= 14) {
      console.log("Trả đúng hạn");
    } else if (actualDays <= 21) {
      console.log("Trả muộn nhẹ - Phạt nhắc nhở");
      lateCount++;
    } else {
      console.log("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
      lateCount++;
    }
  }

  console.log("===============================");
  console.log("Thống kê cuối ngày:");
  console.log("Tổng số lượt trả sách: " + totalTurns);
  console.log("Số lượt trả muộn (>= 15 ngày): " + lateCount);

  