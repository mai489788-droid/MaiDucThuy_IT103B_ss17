let bookName = prompt("nhập tên sách:");
let genre = prompt("nhập thể loại (khoa học, lịch sử, văn học, truyện):");
let condition = prompt("tình trạng (sẵn sàng / đã mượn):");

if (genre === "khoa học" || genre === "lịch sử") {
    if (condition === "sẵn sàng") {
        console.log("sách này có sẵn trong thư viện");
    } else {
        console.log("sách đã được mượn");
    }
} 
else if (genre === "văn học" || genre === "truyện") {
    console.log("sách này có thể đọc giải trí");
}