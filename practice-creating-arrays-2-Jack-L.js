// task 1
let helloArr = Array(7).fill("Hello");
console.log(helloArr);

// task 2
helloArr = helloArr.fill("Greetings!",2 , 5);
console.log(helloArr);

// task 3

let tenMults = Array(5).fill(0);
for (let i = 0; i < tenMults.length; i++ ) {
    tenMults[i] = i * 10
}
console.log(tenMults);
