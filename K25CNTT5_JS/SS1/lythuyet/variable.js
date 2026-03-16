/* 
Biến là gì? dùng để lưu trữ dư liệu

# cách khai báo biến

1. var (1995)
+có thể khai báo lại
+có thể gán lại giá trị
+phạm vi funtinon
+có hoisting truy cập đc
2. let (2015)
+ k thể khai báo lại 
+ có thể gán lại
+phạm vi balcok scope
+có hoisting k truy cập đc
3. const
+ k thể khai báo lại
+ k thể gắn lại
+ thường dùng để khai báo hằng số
+phạm vi balcok scope
+có hoisting k truy cập đc

Quy tắc đặt tên bieenss:
+ k bắt đầu = số, ký tự đặc biệt từ ( _ $)
+ tránh trùng từ khóa đặc biệt ( let , const, var,class,function,..)
+theo quy tắc con lạc đà
+phân biệt chữ hoa với chữ thường


*/

var fullname = "Lê Minh Ja MẪn";
fullname ="Văn"
{
    let a = 8;
    {
        {
            a=100;
        }
    }

}
console.log("giá trị a",a);
console.log("duy hoang");