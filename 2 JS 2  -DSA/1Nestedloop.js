// for (let i=0;i<=9;i++) {       // 
//     for(let j=0;j<=9;j++){     //
//         console.log(i,j);      // 00.....99 for double no.
//     }
// }


// for (let i=9;i>=0;i--) {       // 
//     for(let j=9;j>=0;j--){     //
//         console.log(i,j);      //  99.....00  for  REVERSE double no.
//     }
// }



// for (let i=0;i<=1;i++) {
//     for (let j=0;j<=9;j++) {
//         for (let k=0;k<=9;k++){
//             console.log(i,j,k);    // 000.....199 for triple numbers
//         }
//     }
// }


// for (let i=1;i>=0;i--) {
//     for (let j=9;j>=0;j--) {
//         for (let k=9;k>=0;k--){
//             console.log(i,j,k);    // 199......000  REVERSE for triple numbers
//         }
//     }
// }

// for (let i=0;i<=9;i++) {       // 
//     for(let j=1;j<=8;j++){     //
//         console.log(i,j);    
//     }
// }

// const size = 5;

// for (let row = 1; row <= size; row++) {
//   let line = "";

//   for (let col = 1; col <= size; col++) {
//     if (row === 1 || row === size || col === 1 || col === size) {
//       line += "* ";
//     } else {
//       line += "  ";
//     }
//   }
//   console.log(line);
// }

const n=5;

for(let r=1;r<=n;r++){
    let line="";

    for(let c=1;c<=n;c++){
        if( r===1 || r===5 || c===1 ||c===n){
            line+="* ";

        } else{
            line+="  ";
        }
    }
    console.log(line);
}
