let bookName = prompt("nhập tên sách:");
let borrowerName = prompt("nhập tên người mượn:");
let favoriteLevel = prompt("nhập mức độ yêu thích (1-5):");

let level = Number(favoriteLevel);

if (level === 5 || level === 4) {
    console.log("đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} 
else if (level === 3) {
    console.log("sách này khá ổn, có thể mượn");
} 
else if (level === 2 || level === 1) {
    console.log("sách này bạn có thể cân nhắc mượn lại sau");
}