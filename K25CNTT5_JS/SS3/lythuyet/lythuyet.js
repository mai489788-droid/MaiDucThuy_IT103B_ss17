/* 
đoạn code được lặp đi lặp lại khi tuân theo một quy luật chung!
trong js có 3 vòng lặp chiinhs
1. for
    -dùng khi biết trước số lần lặp
    _for(giá trị khởi tạo ; khởi tạo ; điều kiện ; bước nhảy){
    }
    _luồng hoạt động
2. while
3. do_while

 I - khi nào dùng
 II - cú pháp
 III luồng hoạt động

*/
let i;
for ( let i = 1; i <= 10; i++) {
    console.log(i);
}
for ( let i = 1; i < 4; i++) {
    for ( let j = 1; j < 4; j++) 
        console.log("j",j);
}
for (let number = 1; number <= 10; number++) {
    
    console.log(`\n=== bảng cửu chương ${number} ===`);
    for (let i = 1; i <= 10; i++) {

        console.log(`${number} x ${i} = ${number * i}`);
    }
}