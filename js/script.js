/* Data Type-Number,String,Boolean,Null,Undefined ən bilinənlər bunlardır yəni keçdiklerimiz müəllim.
Primitiveler yuxarıdakilerdi amma  
Non-Primitiveler ise Objectler,Functionlar Kecmişik.

 Value-Referancelar ise ayrıdır meselesen 
Primitive typelarda Value olur meselen 
 let a = 10;
 let b = a;   
 
Non-Primitivelerde ise Reference olur meselen
 let obj1 = {name:"Murad"};
 let obj2 = obj1;
    obj2.name = "Ali";

    bu vaxtı referancları kopyalandığına göre ikisininde name-i "Ali" olacaq çünki ikiside eyni yeri gösterir .

 */

/* value və reference type-lar yaddaşda saxlanmağına görə necə işləyir?. heap və stack mövzusunu izah edin
      
     stackda valuları beraber olsa bele onlar---Heap gedende referanceleri deyişir yeni abc olaraq gedirlerse birinin referancesi
     abc digerinin ise dfg olaraq gedir 


  |  STACK |              | HEAP |
  |  1. ABC|--------------| ABC  |
  |  2. ABC|--------------| DFG  |
  |        |              |      | 
  |        |              |      |
    */

/*    

 Function declaration-keywordu evvelceden elan olunan funksiya meselen bele

function ad(a, b) {
  return a + b;
}

Function Expression
 Funksiya veriable teyin olunur meselen

 const add = function(a, b) {
  return a + b;
}

Function Arrow qısa yazılış formasıdır

const add = (a, b) => a + b;
  
Anonymous Functions - Adı olmayan funksiyadır meselen

const sayHello = function() {
  console.log("Hello");
}

IIFE (Immediately Invoked Function Expression)-yazılan kimi işleyen funksiyaya deyirler 


(function() {
  console.log("IIFE");
})();  
axırda möterize qoymasaq işlemir bu funksiyanı yaradan hansı derecede ağıllıdır ??????

Recursive Functions
Özünü təkrar çağıran funksiya

function factorial(n) {
  if (n === 0) {
    return 1; 
  }
  return n * factorial(n - 1); }

console.log(factorial(5)); 

*/
/* 

Value Type Copy
Primitive types – dəyər üzrə kopyalanır.

let a = 5;
let b = a;
b = 10;
console.log(a); 5-beraber olur
  
Reference Type Copy
Obyektlər referansla kopyalanır – ikisi də eyni yaddaşı göstərir.

let obj1 = { x: 1 };
let obj2 = obj1;
obj2.x = 5;
console.log(obj1.x); // 5

*/

/*  Rest (...)
Obyektdən və ya funksiyadan qalan hissəni toplamaq üçün istifadə olunur.

const {a, ...rest} = {a: 1, b: 2, c: 3};
console.log(rest); 
 {b: 2, c: 3}
  
Spread (...)
Obyekti və ya array-i açıb kopyalamaq/birləşdirmək üçün istifadə olunur.

const obj1 = {a: 1, b: 2};
const obj2 = {c: 3};
const newObj = {...obj1, ...obj2}; */

// let number = Number(prompt("Bir ədəd daxil edin:"));

// if (number > 0) {
//   console.log("Müsbət");
// } else if (number < 0) {
//   console.log("Mənfi");
// } else {
//   console.log("Sıfır");
// }

// //-------------------------------------------------------------------------------------

// let color = prompt("Rəng adını daxil edin:");

// switch (color) {
//   case "qırmızı":
//   case "yaşıl":
//   case "mavi":
//   case "qara":
//   case "sarı":
//     console.log("Əla seçimdir!");
//     break;
//   default:
//     console.log("Naməlum rəng");
// }

// //--------------------------------------------------------------------------------------

// let brand = prompt("Avtomobil markasını daxil edin:");

// switch (marka) {
//   case "bmw":
//   case "audi":
//   case "mercedes":
//     console.log("Almaniya");
//     break;
//   case "toyota":
//   case "honda":
//   case "nissan":
//     console.log("Yaponiya");
//     break;
//   case "ford":
//   case "chevrolet":
//     console.log("Amerika");
//     break;
//   case "peugeot":
//   case "renault":
//   case "Bugatti":
//     console.log("Fransa");
//     break;
//   default:
//     console.log("Naməlum marka");
// }

// //------------------------------------------------------------------------------------

// for (let i = 1; i <= 100; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

// //------------------------------------------------------------------------------------

// let i = 1;

// while (i <= 10) {
//   console.log(i * i);
//   i++;
// }

// //------------------------------------------------------------------------------------

// function tersiniAl(metin) {
//   let tersMetin = "";
//   for (let i = metin.length - 1; i >= 0; i--) {
//     tersMetin += metin[i];
//   }
//   return tersMetin;
// }

// let netice = tersiniAl("Salam");
// console.log(netice);

// //----------------------------------------------------------------------------------

// function goster(insan) {
//   console.log("ad: " + insan.ad);
//   console.log("yas: " + insan.yas);
//   console.log("seher: " + insan.seher);
// }

// let insan = { ad: "Ali", yas: 25, seher: "Bakı" };
// goster(insan);

//-----------------------------------------------------------------------------------

let book = {
  title: "",
  author: "",
  year: 0,
  pages: 0,
};

function setBookInfo(obj) {
  obj.title = prompt("Kitabın adını daxil edin:");
  obj.author = prompt("Müəllifi daxil edin:");
  obj.year = Number(prompt("Çap olunduğu ili daxil edin:"));
  obj.pages = Number(prompt("Səhifə sayını daxil edin:"));
}

function showBookInfo(obj) {
  console.log("Kitabın adı: " + obj.title);
  console.log("Müəllif: " + obj.author);
  console.log("Çap ili: " + obj.year);

  if (obj.pages <= 0) {
    console.log("Səhifə sayı düzgün deyil!");
  } else {
    console.log("Səhifə sayı: " + obj.pages);
  }

  if (obj.year < 2000) {
    console.log("Köhnə kitab");
  } else {
    console.log("Yeni kitab");
  }
}

function calculateBookAge(obj) {
  let indikiIl = 2025;
  return indikiIl - obj.year;
}

setBookInfo(book);
showBookInfo(book);
console.log("Kitabın yaşı: " + calculateBookAge(book) + " il");
