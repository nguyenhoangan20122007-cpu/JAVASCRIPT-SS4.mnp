let n = parseInt(prompt("Nhập vào một số nguyên:"));
if (n % 2 === 0) {
    console.log(`Số ${n} là số chẵn`);
} else {
    console.log(`Số ${n} là số lẻ`);
}

if (n < 0) {
    console.log(`Số ${n} là số âm`);
    console.log(`giá trị của ${n} không phù hợp để tạo dãy số`);

} else if (n > 0) {
    console.log(`Số ${n} là số dương`);
    for (let i = 1; i <= n; i++) {
        console.log(`${i}`);
    }
} else {
    console.log("n = 0");
    console.log(`giá trị của ${n} không phù hợp để tạo dãy số`);
}