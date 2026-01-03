// array 20 methods

//map//

// const arr=[1,2,3,4,5,6,7,8,9,];
// const mapped =arr.map(Element => Element + 30);
// console.log(mapped);

//Output: [31,32,33,34,35,36,37,38,39]

//filter//
// const arr=[1,2,3,4,5,6,7,8,9];
// const filterd=arr.filter(element=> element ===2 || element ===4 || element ===6 || element ===8);
// console.log(filterd);

//Output: [2,4,6,8]

//sort//

// const arr=[1,2,3,4,5,6,];
// const alphabet=[ "f","a","c","v","z"];
// //desecending order//
// descend=arr.sort((a,b) => a > b ? -1:1);
// console.log(descend);

//Output: [6,5,4,3,2,1]

// ascent =alphabet.sort((a,b) => a > b ? 1:-1);
// console.log(ascent);

//Output: ["a","c","f","v","z"]

// For each //

// const arr =[1,2,3];
// arr.forEach (element => { console.log(element);});

//Output:
// 1
// 2
// 3

//concat//
//  const arr1 = ["a","b","c"];
//  const arr2 = ["d","e","f"];
//  console.log(arr1.concat(arr2));
//  console.log(arr1)
//  console.log(arr2)

//Output:["a","b","c","d","e","f"]
//["a","b","c"]
//["d","e","f"]

//every//
// const arr=["1","2","3","4","5","6","7",]
// //all elements are grater than 5
// const greaterFive =arr.every (num => num > 5);
// console.log(greaterFive);
// //all the elements are less than 9
// const lessnine =arr.every(num => num < 9);
// console.log(lessnine);

//Output:false
//true


// Some 

// const arr=[1,2,3,4,5,6,7];
// // at least one element is greater than 5 ?
// const greaterNum = arr.some (num => num > 5);
// console.log(greaterNum);
// //at least one element is less than or equal to 0?
// const lessNum =arr.some(num => num <= 0);
// console.log(lessNum);

//Output:true
//false

//Includes
// const arr =[1,2,3,4,5,6,];
// console.log(arr.includes(2));
// console.log(arr.includes (7));

//Output:true
//false


//Join
// const arr =[ "m","a","n","d","e","e","p"];
// console.log(arr.join(''));

//Output:mandeep

//Reduce//
// const arr =[1,2,3,4,5,6];
// const reduced =arr.reduce ((total,current) => total +current);
// console.log(reduced);

//Output:21

//Find
// const arr= [1,2,3,4,5,6,7,8,9,10];
// const found = arr.find(element => element > 5);
// console.log(found);

//Output:6

//Find Index
// const arr=["Danny","Mandeep","John","Ruby"];
// const indexFinder =arr.findIndex(element => element === "Mandeep");
// console.log(indexFinder);

//Output:1

//IndexOf//
// const arr =["Danny", "Mandeep", "John", "Ruby"];
// const indexFinder = arr.indexOf ("Mandeep");
// console.log(indexFinder);

//Output:1

//Fill//
// const arr= new Array(3);
// console.log(arr);
// console.log(arr.fill(10));

//Output:[empty,empty,empty]
//[10,10,10]


//Slice//
// const arr= ["a", "b", "c", "d", "e"]
// const sliced = arr.slice(2,4)
// console.log(sliced)
// console.log(arr)

//Output:["c","d"]
// ["a","b","c","d","e"]



//reverse//
// const arr =[1,2,3];
// arr.reverse ();
// console.log(arr);

//Output:[3,2,1]

//Push//
// const fruits = ["Apple","Peach"];
// console.log(fruits.push("Banana"));
// console.log(fruits); 

//Output:["Apple","Peach","Banana"]

//Pop//
// const fruits = ["Apple","Peach"];
// fruits.pop();
// console.log(fruits);

//Output:["Apple"]

//Shift//
// const fruits = ["Apple","Peach"];
// fruits.shift();
// console.log(fruits);

//Output:["Peach"]

//Unshift//
// const fruits =["Apple", "Peach"];
// console.log( fruits.unshift ("Banana","Orange"));
// console.log(fruits);

//Output:["Apple","Peach","Banana","Orange"]


