 //Asynchronous Javascript Function   (async js coding)

 // jo bhi code async nature ka ho, usey side stack mein bhej do and
// agle code ko chalao jo bhi sync nature ka ho, jab bhi saara syn code
// chal jaaye, tab check karo ki async code complete hua ya nahi and
// agar wo complete hua ho to usey main stack mein laao and chalo-

// https://randomuser.me/api/ 

const ans= async ()=>{
    const blob=await fetch(`https://randomuser.me/api/ `);
    const res=await blob.json();
    console.log(res);
    
}
console.log(ans());

// JavaScript is single-threaded
// ➡️ It can do one task at a time

// Some tasks take time:

// Database queries (MongoDB)

// API calls

// File system

// Timers

// If JS waited for them, the server would freeze ❌

// 👉 Async JavaScript allows JS to continue running while waiting
