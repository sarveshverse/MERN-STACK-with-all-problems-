// make an object with at least 5 keys
let obj = {
  Instructore: "Rajat",
  course: "JavaScript",
  duration: "8 months",
  batch: "Afternoon",
  platform: "Online",
};

// print number of keys using code, not by counting manually
console.log("Number of keys:", Object.keys(obj).length);

// make a copy of this object
let copy = { ...obj };

// delete the key Instructore from the new copy
delete copy.Instructore;

// print both old and new copy — they should be different
console.log("Old object:", obj);
console.log("New copy:", copy);