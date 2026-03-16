/*
    Local storage : dịch vụ lưu trữ trên trình duyệt
    Dung lượng : 
        local storage , session storage  : tầm 5-10MB : 1MB = ? 1024kb
        1 ảnh tầm 100kb 

    local storage : lưu trữ dữ liệu mai mãi , tức là khi các em đóng trình duyệt tắt ,át ... thì dữ liệu không mất 
    session storage : phuên làm việc , nếu đóng trình duyệt  , tắt mát thì diwx ;iêky sẽ bị ,ất 

    Cách thao tác dữ liệu 
    THAO TÁC LÀM VIỆC ( LẤY VỀ , CẬP NHẬT , XÓA )



    1. THAO TÁC DỮ LIỆU
    localstorage.setItem("tên giá trị cần lưu ", giá trị cần lưu )
    KHI LƯU DỮ LIỆU OBJECT VÀ ARRAY THÌ CÁC EM PHẢI CHUYỂN SANG ĐỊNG DẠNG JSON.
    CÁCH CHUYỂN SANG ĐỊNH DẠNG JSON : JSOn.stringify(giá trị)
    2. LẤY DỮ LIỆU
    localStorage.getItem
 */
//let fullName='Lê Minh Thu";
//localStorage.setItem("fullName",fullName)
// let student = [ "thuy" , "trang"];
// localStorage.setItem("student",JSON.stringify(student));
// let age = 18 ;
// localStorage.setItem("age",age);
// console.log(localStorage.getItem("fullName"));

// let student = localStorage.getItem("stdent");
// console.log("student",stduent);

// let products =[ 
//     {
//         id ; 1,

//     }
// ]
  