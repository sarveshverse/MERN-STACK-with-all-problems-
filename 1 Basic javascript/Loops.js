// for..in = keys 
let student ={
    name:"sarvesh",
    age:22,
};
for (let key in student) {
    console.log(key,student[key]);
}

// for..of = values  mostly used in array & string
for (const name of "sarvesh") {
    console.log(name);
}