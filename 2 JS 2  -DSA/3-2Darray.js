// let arr=[
//     [1,2585,599292,0],
//     [1,2582,9292,0],
//     [14,2585,599292,0],
//     [1,2585,5292,0],
//     [1,255],
// ]
// let sum=0;
// let count=0;

// for(let i=0;i<arr.length;i++){
//     for (let j=0;j<arr[1].length;j++) {
//         sum+=arr[i][j];
//         count++;
//     }
// }
// console.log(sum);
// console.log("average", sum/count);

// .............

// let arr=[
//     [1,2585,599292,0],
//     [1,2582,9292,0],
//     [14,2585,599292,0],
//     [1,2585,5292,0],
// ]
// let sum=0;
// let count=0;

// for(let i=0;i<arr.length;i++){
//     for (let j=0;j<arr[1].length;j++) {
//         sum+=arr[i][j];
//         count++;
//     }
// }
// console.log(sum);
// console.log("average", sum/count);

// for(let i=0;i<arr[i].length;i++){
//     for (let j=0;j<arr.length;j++) {
//         console.log(arr[j][i]);
//     }
// }

// ........

// let arr=[
//     [1,2585,599292,0],
//     [1,2582,9292,0],
//     [14,2585,599292,0],
//     [1,2585,5292,0],
// ]
// let sum=0;
// let count=0;

// for(let i=0;i<arr.length;i++){
//     for (let j=0;j<arr[1].length;j++) {
//         sum+=arr[i][j];
//         count++;
//     }
// }
// console.log(sum);
// console.log("average", sum/count);

// .......

// let arr=[
//     [1,2585,599292,3],       //from down to up
//     [1,2582,9292,2],
//     [14,2585,599292,1],
//     [1,2585,5292,0],
// ]
// let sum=0;
// let count=0;

// for(let i=0;i<arr.length;i++){
//     for (let j=0;j<arr[1].length;j++) {
//         sum+=arr[i][j];
//         count++;
//     }
// }
// console.log(sum);
// console.log("average: "+sum/count);

// let n=arr.length;
// let m=arr[0].length;
// for (let i=m-1;i>=0;i--){
//     for(let j=n-1;j>=0;j--){
//         console.log(arr[j][i]);
//     }
// }

// let nums=[];
// for (let i=0;i<n;i++){
//     for(let j=0;j<m;j++){
//         sum+=arr[i][j];
//     }
//     nums[i]=sum;
//     sum=0;
// }

//......

// let matrix =[
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]

// let n = matrix.length;
// let total=0;

// // Only the main diagonal  1+5+9=15
// let mainSum = 0;
// for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n; j++) {
//         if (i === j) mainSum += matrix[i][j];
//     }
// }
// console.log(mainSum);   // 15

// // Only the anti diagonal   3+5+7=15
// let antiSum = 0;
// for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n; j++) {
//         if (i + j === n - 1) antiSum += matrix[i][j];
//     }
// }
// console.log(antiSum);   // 15


// for (let i = 0; i < n; i++) {          //1 + 3 + 5 + 7 + 9 = 25  (5 will count only one time)
//     for (let j = 0; j < n; j++) {
//         if (i === j || i + j === n - 1) {
//             total += matrix[i][j];
//         }
//     }
// }

// console.log("Total of both diagonals:", total); 


//......

