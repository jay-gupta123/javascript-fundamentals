 var array=[1,2,3,4]
 //for iterating each element in array:- forEach method used which simple tell :- array ke har ek element ke liye function chalao
array.forEach(function(val){
    val+=' hello';
    console.log(val);
    
})
//map:- when you want to perofrom operation in each element of array and recieve output in new array then map is used
console.log(array);
var newarray=array.map((val)=>{
    return val;
})

console.log(newarray);
//map basic means:-
//Blank array create hue with size of array size 
// we return or store 'num' in new array (blank) untill map visit all element of array

//Filter:-  gives filtered array , work on true/false
var ans=array.filter(function(val){
    if(val>3){
        return true;
    }
    else{
        return false;
    }
});
console.log(ans);

//Find:- finding element in array that first occur
var val=array.find((val)=>{
    if(val===2) return val;
    // if(val===12) return val;

})
console.log(val);


//indexof:-In JavaScript, the indexOf() array method is used to find the first index at which a given element appears in an array.


const fruits = ["apple", "banana", "orange"];

console.log(fruits.indexOf("banana")); // 1
console.log(fruits.indexOf("grape"));  // -1

