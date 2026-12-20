let c = Number(prompt("Nhập Nhiệt độ C:"))

let f = ((c * 9/5) + 32)

alert(c + "độ C =" + f + "độ F")

//Chuyển từ mét sang feet
let metter = Number(prompt("Nhập số mét:"));

let feet = (metter * 3.28084);

alert (metter + "mét chuyển sang feet :" + feet);

//Tính diện tích hình vuông

let a = Number(prompt("Nhập độ dài cạnh hình vuông:"));

let s = (a * a);

alert("Diện tích hình vuông là:" + s);

//Tính diện tích hình chữ nhật
let cd = Number(prompt("Nhập chiều dài:"));
let cr = Number(prompt("Nhập chiều rộng:"));

let tong = (cd * cr);

alert("Diện tích hình chữ nhật là:" + tong);

//Tính diện tích tam giác vuông 
let a1 = Number(prompt("Nhập cạnh góc vuông thứ nhất:"))
let b1 = Number(prompt("Nhập cạnh góc vuông thứ hai:"))

let tong1 = (a1 * b1)/2

alert("Diện tích tam giác vuông là:" + tong1)

//Giải phương trình bậc 1
let a2 = Number(prompt("Nhập hệ số a:"));
let b2 = Number(prompt("Nhập hệ số b:"));

if (a2 !== 0) {
    let xc = -b / a;
    alert("Phương trình có nghiệm x = " + x);
} else if (b2 === 0) {
    alert("Phương trình có vô số nghiệm");
} else {
    alert("Phương trình vô nghiệm");
}

//Giải phương trình bậc 2
let a3 = Number(prompt("Nhập hệ số a:"));
let b3 = Number(prompt("Nhập hệ số b:"));
let c3 = Number(prompt("Nhập hệ số c:"));

if (a3 === 0) {
    if (b3 === 0) {
        if (c3 === 0) {
            alert("Phương trình có vô số nghiệm");
        } else {
            alert("Phương trình vô nghiệm");
        }
    } else {
        let x = -c / b;
        alert("Phương trình có nghiệm x = " + x);
    }
} else {
    let delta = b3 * b3 - 4 * a3 * c3;

    if (delta < 0) {
        alert("Phương trình vô nghiệm");
    } else if (delta === 0) {
        let x = -b3 / (2 * a3);
        alert("Phương trình có nghiệm kép x = " + x);
    } else {
        let x1 = (-b3 + Math.sqrt(delta)) / (2 * a3);
        let x2 = (-b3 - Math.sqrt(delta)) / (2 * a3);

        alert("Phương trình có hai nghiệm phân biệt:\nx1 = " + x1 + "\nx2 = " + x2);
    }
}

//Kiểm tra một số có phải là tuổi hợp lệ của một người không
let age = Number(prompt("Nhập tuổi của bạn:"))

if (Number.isInteger(age) && age > 0 && age < 120) {
    alert("Đây là tuổi hợp lệ!!")
} else {
    alert("Vui lòng nhập tuổi hợp lệ!!")
}