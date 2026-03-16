let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
]
 let index = 5;

const showMenu = () => {
    let choice = +prompt(`
    ========= STUDENT MANGEMENT SYSTEM =========
      1. Create Student
      2. Read All Students
      3. Filter Scholarship Candidates
      4. Update Student Profile
      5. Delete Record
      6. Compliance Verification
      7. Academic Statistics
      8. Data Normalization
      0. Exit
    ============================================
      Select function:
   `)
   return choice;
}
//  create student
const createStudent = () => {
  let name = prompt("Enter student name:");
 if(name.trim() === "") { return alert("Student name cannot be empty!");
  }
  let age = parseInt(prompt("Enter student age:"));
  if (isNaN(age) || age < 0) {
    return alert("Invalid age!");
  }
  let gpa = parseFloat(prompt("Enter student GPA (0 - 10.0):"));
  if (isNaN(gpa) || gpa < 0 || gpa > 10) {
    return alert("Invalid GPA! Must be between 0 and 10.0");
  }
  let status = prompt("Enter student status (active/inactive):");
   if(status !== "active" && status !== "inactive") {
    return alert("Invalid status! Must be 'active' or 'inactive'.");
  }

  let newStudent = {
    id : index++,
    name : name,
    age : age,
    gpa : gpa,
    status : status
  }
  students.push(newStudent);
//   check xem mảng student có dữ liệu chưa --> dùng if
  if(students.length === 1) {
    alert("Student created successfully!");
  }
  alert(`Student created with ID\n: ${newStudent.id} | Name: ${newStudent.name} | Age: ${newStudent.age} | GPA: ${newStudent.gpa} | Status: ${newStudent.status}`);
  console.log
}

// Read All Students



const main = () => {
    let condition = true;
    while (condition) {
        switch (showMenu()) {
            case 1:{
                createStudent();

            }

                break;
            case 2:
                break;

            case 3:
                break;
            case 4:
                break;
            case 5:
                break;
            case 6:
                break;
            case 7:
                break;
            case 8:
                break;
            case 0:
                alert("Goodbye! Thank you for using the Student Management System.");
                condition = false;
                break;

            default:
                break;
        }

    }
}
main(); 