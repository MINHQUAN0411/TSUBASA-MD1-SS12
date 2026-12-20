let n1 = Number(prompt("Nhập số lượng số Fibonacci muốn in:"));

let a1 = 0;
let b1 = 1;
let next1;

let result1 = "";

for (let i1 = 1; i1 <= n1; i1++) {
    result1 += a1 + " ";

    next1 = a1 + b1;
    a1 = b1;
    b1 = next1;
}

alert(result1);

//Tính giai thừa của một số nguyên dương
let n2 = Number(prompt("Nhập số nguyên dương:"));

let result2 = 1;

if (Number.isInteger(n2) && n2 > 0) {

    for (let i2 = 1; i2 <= n2; i2++) {
        result2 = result2 * i2;
    }

    alert(n2 + "! = " + result2);

} else {
    alert("Vui lòng nhập số nguyên dương!");
}

//In tam giác vuông ở các vị trí khác nhau
let height3 = 5;

document.write("<pre>");

// Tam giác 1
for (let i3 = 1; i3 <= height3; i3++) {
    for (let j3 = 1; j3 <= i3; j3++) {
        document.write("*");
    }
    document.write("\n");
}

document.write("\n");

// Tam giác 2
for (let i3 = height3; i3 >= 1; i3--) {
    for (let j3 = 1; j3 <= i3; j3++) {
        document.write("*");
    }
    document.write("\n");
}

document.write("\n");

// Tam giác 3
for (let i3 = 1; i3 <= height3; i3++) {
    for (let j3 = 1; j3 <= height3 - i3; j3++) {
        document.write(" ");
    }

    for (let j3 = 1; j3 <= i3; j3++) {
        document.write("*");
    }

    document.write("\n");
}

document.write("\n");

// Tam giác 4
for (let i3 = height3; i3 >= 1; i3--) {
    for (let j3 = 1; j3 <= height3 - i3; j3++) {
        document.write(" ");
    }

    for (let j3 = 1; j3 <= i3; j3++) {
        document.write("*");
    }

    document.write("\n");
}

document.write("</pre>");

//In hình chữ nhật rỗng
let rows4 = Number(prompt("Nhập số dòng:"));
let cols4 = Number(prompt("Nhập số cột:"));

document.write("<pre>");

for (let i4 = 1; i4 <= rows4; i4++) {

    for (let j4 = 1; j4 <= cols4; j4++) {

        if (i4 === 1 || i4 === rows4 || j4 === 1 || j4 === cols4) {
            document.write("*");
        } else {
            document.write(" ");
        }

    }

    document.write("\n");
}

document.write("</pre>");

//Tính lãi suất ngân hàng
let principal5 = Number(prompt("Nhập số tiền ban đầu:"));
let months5 = Number(prompt("Nhập số tháng gửi:"));
let rate5 = Number(prompt("Nhập lãi suất hàng tháng (%):"));

let total5 = principal5;

if (principal5 > 0 && Number.isInteger(months5) && months5 > 0 && rate5 >= 0) {

    for (let i5 = 1; i5 <= months5; i5++) {
        total5 = total5 * (1 + rate5 / 100);
    }

    let interest5 = total5 - principal5;

    alert(
        "Số tiền ban đầu: " + principal5 +
        "\nTổng tiền sau " + months5 + " tháng: " + total5.toFixed(2) +
        "\nTổng tiền lãi: " + interest5.toFixed(2)
    );

} else {
    alert("Vui lòng nhập thông tin hợp lệ!");
}