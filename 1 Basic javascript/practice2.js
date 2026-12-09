//let x = 900;

//console.log(x % 3 === 0 ? "yes" : "no");




// Total distance travelled by the drone, in centimetres
let totalCm = 140080;

// Break it down into whole KM, whole M, and leftover CM
const km = Math.floor(totalCm / 100000);          // 100,000 cm in 1 km
const remainderAfterKm = totalCm % 100000;

const m = Math.floor(remainderAfterKm / 100);      // 100 cm in 1 m
const cm = remainderAfterKm % 100;

// Build the output, skipping any unit that is exactly 0
const parts = [];
if (km !== 0) parts.push(`${km} KM`);
if (m !== 0) parts.push(`${m} M`);
if (cm !== 0) parts.push(`${cm} CM`);

console.log(parts.join(", "));