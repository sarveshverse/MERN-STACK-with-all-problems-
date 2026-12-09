const grouped = {};

for (const emp of employees) {
  if (!grouped[emp.department]) {
    grouped[emp.department] = [];
  }
  grouped[emp.department].push(emp.name);
}

console.log(grouped);