// Group employee names by department using an object.
const employees = [
  { name: "Asha", department: "IT" },
  { name: "Ravi", department: "HR" },
  { name: "Neha", department: "IT" },
];

const grouped = {};

for (const emp of employees) {
  if (!grouped[emp.department]) {
    grouped[emp.department] = [];
  }
  grouped[emp.department].push(emp.name);
}

console.log(grouped);
// Expected: { IT: [ 'Asha', 'Neha' ], HR: [ 'Ravi' ] }
