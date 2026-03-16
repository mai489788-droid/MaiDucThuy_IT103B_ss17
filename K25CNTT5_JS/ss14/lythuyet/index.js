// DOM - Document Object Model

// console.dir(document); 

// document.geElementById

let div = document.getElementById("demo-id");

console.log(div);


// document.getElementByClassName()

let elementList = document.getElementsByClassName("demo-class")
console.log(elementList);

let div1 = elementList[0]; // div đầu tiên 

let b = elementList[2]; //thẻ b cuối cùng

console.log(div1);

console.log(b);

console.log(elementList);

for(let i = 0; i <=elementList.length - 1; i = i + 1) {
    console.log(elementList);
    
}

// document.getElementsByTagName()
let divs = document.getElementsByClassName("div") //HTML conlecttion

console.log(divs);


// document.querySelector
let div2 = document.querySelector("div#demo-id.demo-class"); 

console.log(div2);

let elements =  document.querySelectorAll(".demo-class");

console.log(div); 

// document.querySelectorAll



// innerHTML , innerTexxt   , textContent

let p = document.getElementById("paragraph");
// console.dir(document);
// console.dir(p);

console.log(p.innerHTML);

console.log(p.innerText);

console.log(p.textContent);

p.textContent = "xin chào bé nha "

p.innerText = "anh yêuuuuuuuuuuuu"

p.innerHTML = "<b> <i>chin chào bây bii nheeeee</i></b>"


// getAttribute
// setAttribute

let img = document.getElementsByTagName("img")[0];
console.log(img);
let link = img.getAttribute("src"); //
console.log(link);


let a = document.getElementById("hello");
// console.log(a);

let url = a.getAttribute("anchor");
console.log(url);


