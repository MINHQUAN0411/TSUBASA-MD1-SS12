//Sử dụng vòng lặp để đếm từ 1 đến 100.
for (let i = 1; i <= 100; i++) {
    document.write(i + "<br>");

    if (i === 99) {
        alert("Đã hoàn thành!!")
    }
}

//Kiểm tra nhiệt độ 
let temperature = Number(prompt("Nhập nhiệt độ hiện tại:"));

while (temperature > 100 || temperature < 20) {

    if (temperature > 100) {
        alert("Hãy giảm nhiệt độ!");
    } else {
        alert("Hãy tăng nhiệt độ!");
    }

    temperature = Number(prompt("Nhập lại nhiệt độ:"));
}

alert("Nhiệt độ đã ổn định!");

//Hiển thị 20 số Fibonacci đầu tiên
let a = 0;
let b = 1;

for (let i = 1; i <= 20; i++) {

    document.write(a + "<br>");

    let next = a + b;

    a = b;
    b = next;
}

//Tìm số Fibonacci đầu tiên chia hết cho 5
let a4 = 0;
let b4 = 1;

while (true) {

    if (a4 % 5 === 0 && a4 !== 0) {
        alert("Số Fibonacci đầu tiên chia hết cho 5 là: " + a4);
        break;
    }

    let next4 = a4 + b4;

    a4 = b4;
    b4 = next4;
}

//Tính tổng 20 số Fibonacci đầu tiên
let a5 = 0;
let b5 = 1;
let total5 = 0;

for (let i5 = 1; i5 <= 20; i5++) {

    total5 += a5;

    let next5 = a5 + b5;

    a5 = b5;
    b5 = next5;
}

alert("Tổng 20 số Fibonacci đầu tiên là: " + total5);

//Tính tổng 30 số chia hết cho 7 đầu tiên
let count6 = 0;
let number6 = 1;
let total6 = 0;

while (count6 < 30) {

    if (number6 % 7 === 0) {
        total6 += number6;
        count6++;
    }

    number6++;
}

alert("Tổng 30 số chia hết cho 7 đầu tiên là: " + total6);

//FizzBuzz
for (let i7 = 1; i7 <= 100; i7++) {

    if (i7 % 3 === 0 && i7 % 5 === 0) {
        document.write("FizzBuzz<br>");
    } else if (i7 % 3 === 0) {
        document.write("Fizz<br>");
    } else if (i7 % 5 === 0) {
        document.write("Buzz<br>");
    } else {
        document.write(i7 + "<br>");
    }
}