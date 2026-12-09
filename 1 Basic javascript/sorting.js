//arrayName.sort();
//syntaxx

/*let arr = [null,undefined,0,9,"kkkk","ppp","0","9",'a a a a'];
arr.sort();
console.log(arr);*/


let arr=[2,4,3,1994,3,28292,27272,26474];

function compare (a,b){
    return a-b;
}
arr.sort(compare);
console.log(arr);