 //Object In JavaScript
//Key value pair _- object
var obj={
    name:"jay",
    age:12
};
console.log(obj.name);
console.log(obj['name']);  //same work as above

//to freeze value used 
// Object.freeze(obj);
obj.age=25;
console.log(obj.age); 

// delete obj.name;
console.log(obj);

for(let key in obj){
    console.log(key,obj[key]);
    
}
// No reference copy;- const copy= obj ; ❌ Wrong (reference copy)

const copy = { ...obj };
// const copy = Object.assign({}, user);  //same work


console.log(copy);


// Merging Object
const defaults = { role: "user", active: true };
const data = { name: "Alice" };

const result = { ...defaults, ...data };
 console.log(result);

 //Destructuring Objects ⭐ (VERY IMPORTANT)
 //Destructing means taking values out of an object and putting then into variable in one line
//  const name =obj.name;  //Without destructuring ❌
//  const age=obj.age;
// you can peroform same operation like
const {name,age}=obj;   //With destructuring 
//Rule #1 (MOST IMPORTANT)

// 15. Nested Object Handling

const user = {
  profile: {
    name: "Alice",
    address: { city: "NY" }
  }
};
console.log(user.profile.address.city);


//Converting Object to Json vice versa

// JSON.stringify(user); // object → JSON
// JSON.parse(jsonData); // JSON → object



