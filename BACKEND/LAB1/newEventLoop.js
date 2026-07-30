console.log("This is the starting point of my code");
setTimeout(()=>{
    console.log("This is first timeout function");
}, 5000);
setTimeout(()=>{
    console.log("This is second timeout function");
}, 2000);
process.nextTick(()=>{
    console.log("This is process.nextTick code");
})
console.log("This is the end point of my code");