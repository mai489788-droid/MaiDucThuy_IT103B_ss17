/* 
    Vòng lặp while
    1. Khi nào dùng ? không biết trước số lần lặp
    2. cú pháp while(condition){
    
    }
    3. luồng hoạt động
    _CHẠY LẦN ĐẦU TIÊN SAU ĐÓ KIỂM TRA ĐIỀU KIỆN
    + 


*/
let passwword;
passwword = prompt("nhập password");//2
while(passwword !="12345"){
    passwword = prompt("nhập lại đi bây bi")//12345
     count++;//1;
     if(count==2 ){
        break
     }
    }
console.log("chào em iu")