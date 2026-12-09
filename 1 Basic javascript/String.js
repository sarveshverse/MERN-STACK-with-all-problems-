// const name="sarvesh";

// console.log(name.length);

// console.log(name[0]);  //Access a character [by index]
// console.log(name[4]);  //Access a character [by index]

// const firstName="sarvesh";
// const lastName="dahake";
// const fullName = firstName+" "+lastName;
// console.log(fullName);

// const text = "Sarvesh Dahake";
// console.log(text.toUpperCase());
// console.log(text.toLowerCase());

// const sentence ="I love javascript";
// console.log(sentence.includes("love"));
// console.log(sentence.includes("python"));

// const text="I love javascript";
// console.log(text.indexOf("love"));

// const text = "JavaScript";
// console.log(text.slice(2));
// console.log(text.slice(2,4));
// console.log(text.slice(2,-5));


//mixed main problem
const firstName="sarvesh";
const lastName="dahake";

const first = firstName[0].toUpperCase()+firstName.slice(1);
const last = lastName[0].toUpperCase()+lastName.slice(1);

console.log(`my name is ${first} ${last}`);