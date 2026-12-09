// const numbers=[12,5,8,21,7];
// newArray=[];
// for(let i=numbers.length-1;i>=0;i--) {
//     newArray.push(numbers[i]);
// }
// console.log(newArray);    //[ 7, 21, 8, 5, 12 ] 


// const Numbers=[12,5,8,21,7];
// let reverseNumbers=Numbers.reverse();
// console.log(reverseNumbers);          //[ 7, 21, 8, 5, 12 ] 

// const numbers=[4,7,4,9,2,4,7];
// const target=4;
// let result =[];
// for (let n of numbers) {
//     if(n!==target)
//         result.push(n);
// }
// console.log(result);              //[ 7, 9, 2, 7 ]


// function countVowels(str) {
//     let count = 0;
//     for (let ch of str.toLowerCase()) {
//         if ("aeiou".includes(ch)) {
//             count++;
//         }
//     }
//     return count;
// }

// const str = "JavaScript";
// console.log("Vowels: " + countVowels(str)); // Vowels: 3


// const products = [
//     { name: "Keyboard", price: 1200, rating: 4.2 },
//     { name: "Mouse", price: 700, rating: 4.5 },
//     { name: "Monitor", price: 8500, rating: 4.1 },
//     { name: "USB Cable", price: 300, rating: 4.0 }
// ];
// products.sort((a,b) => a.price - b.price);

// for (let p of products) {
//     console.log(p.name)
// }


// const str ="hello";
// let rev="";
// for (let i=str.length-1;i>=0;i--) {
//     rev=rev+str[i];
// }
// console.log(rev);

// const arr=[1,2,3,4,5];
// let sum=0;
// for (let a of arr) {
//     sum=sum+a;
// }
// console.log(sum);

// const arr = [4, 9, 2, 7];
// let max=arr[0];
// for (let n of arr) {
//     if(n>max) {
//         max=n;
//     }
// }
// console.log(max);

// const arr = [1, 2, 3, 4, 6];
// let count=0;
// for(let a of arr){
//     if(a%2===0) {
//         count++;
//     }
// }
// console.log(count);

// const person = { name: "Aman", age: 20,city:"pune" };
// console.log(person.name + " " + person.age + person.city); // Aman 20

// const students = [
//     { name: "Aman", marks: 78 },
//     { name: "Neha", marks: 91 },
//     { name: "Ravi", marks: 84 },
//     { name: "Pooja", marks: 69 }
// ];
// let total=0;
// for (let s of students) {
//     total=total+s.marks;
// }
// console.log(total/students.length);

// let a=10;
// let b=20;
// function add(a,b){
    
// }
// console.log(a+b);

// const a=10;
// function isEven(a){
//     return(a%2===0);
// }
// console.log(isEven(10));

// function greet(name) {
//     return "hello "+ name;
// }
// console.log(greet("sarvesh"));

// const arr=[10,20,30];
// const doubled=arr.map((value) =>value *2);
// console.log(doubled);

