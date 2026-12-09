//changing element []
// const arr=[1,5,4,6,3];
// arr[1]=2;    //here 2 will be replaced on 5 which has index value 1
// console.log(arr);

// // empty array 
// // const empty = [];
// // console.log(empty.length); 

// // print arr with index number only
// // const arr=[1,5,3,4,5];
// // console.log(arr[1]);

// // array methods

// const arr=[10,20,30,40,50];
// console.log (arr.length);

// arr.push(99);  //push add to last element
// console.log(arr);  //[ 10, 20, 30, 40, 50, 99 ]

// arr.pop();   // remove the last element
// console.log(arr); //[ 10, 20, 30, 40,50 ]

// arr.unshift(1);   //add new element at first
// console.log(arr); //[ 1, 10, 20, 30, 40, 50]

// arr.shift();  //remove the first element
// console.log(arr); //[ 10, 20, 30, 40, 50]

// arr.splice(3,4,5); //The items before index 3 stay.others are removed
// console.log (arr); //[ 10, 20, 30 ]

// arr.slice();  //return copy of selection
// console.log(arr); //[ 10, 20, 30 ]

// const orders=["pizza","burger","pasta","sandwich","momos"];

// orders.shift();
// console.log(orders);

// //First 1: start at index 1 (where "pasta" is).
// // Second 1: remove 1 item (just "pasta").
// // "biryani", "noodles": insert these two at that position.
// orders.splice(1,1,"biryani" ,"noodles"); 
// console.log(orders);


// let str = "abc";
// console.log(str.split(""));

// let arr = ["a","b","c"];
// console.log(arr.reverse());

// console.log(arr.join(""));


// function checkPalindrome (str){
//     const reverse= str.split("").reverse().join("");

//     if(str===reverse){
//         console.log(str+" is Palindrome");
//     }
//     else{
//         console.log(str+" not Palindrome");
//     }
// }
// checkPalindrome ("madam");
// checkPalindrome ("hello");


// let players = [
//   { name: "Rahul", stats: { runs: 45, wickets: 2 } },
//   { name: "Vikram", stats: { runs: 78, wickets: 0 } },
//   { name: "Suresh", stats: { runs: 60, wickets: 1 } },
// ];
// players.sort((a,b) => (b.stats.runs)-(a.stats.runs));
// console.log(players);

// let arr =[10,20,50,99];
// let max =arr[0]; //store 10 at this max

// for (let i=1;i<arr.length;i++) {
//     if (arr[i]>max) {
//         max=arr[i];
//     }
// }
// console.log(max);

// let arr =[10,20,50,99];
// let min =arr[0];
// for (let i=1;i<arr.length;i++) {
//     if(arr[0] < min) {
//         min=arr[0];
//     }
// }
// console.log(min);

// let arr =[10,20,50,99];
// console.log(arr.reverse());

// let arr =[10,20,50,99];
// let sum=0;
// for (let i=0;i<arr.length;i++) {
//     sum+=arr[i];
// }
// console.log(sum);

// let arr =[10,20,50,99];
// console.log(arr.includes(99));

// let str ="sarvesh";
// console.log(str.split("").reverse().join(""));

// let str="madam";
// if (str===str.split("").reverse().join("")) {
//     console.log("palindrome");
// }
// else{ 
//     console.log("not palindrome");
// }

// let str="sarveshA";
// let count=0;
// for (let ch of str) {
//     if("aeiouAEIOU".includes(ch)) {
//         count++;
//     }
// }
// console.log(count);

// function add(a,b) {
//     return a+b;
// }

// console.log(add(1,1));

function check(num) {
    if(num%2===0){
        return "even";
    }else{
        return "odd";
    }
}
console.log(check(4));

