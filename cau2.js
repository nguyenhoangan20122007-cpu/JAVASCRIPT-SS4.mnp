for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0 && i % 3 === 0) {
        console.log("FizzBuzz");

    } else if (i % 5 === 0) {
        console.log("Buzz");

    } else if (i % 3 === 0) {
        console.log("Fizz");

    } else {
        console.log(i);

    }
}

let sum = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 !== 0) {
        sum += i;
    }
}
console.log("Tổng các số in ra Fizz là:", sum);