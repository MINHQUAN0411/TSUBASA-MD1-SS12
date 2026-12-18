// Luyện tập cấu trúc điều kiện
let a = Number(prompt("Nhập số a:"));
let b = Number(prompt("Nhập số b:"));

if ( b === 0) {
    alert ("Không thể chia cho 0");
} else if (a % b === 0) {
    alert (a + " chia hết cho " + b);
} else { 
    alert (a + " không chia hết cho " + b);
}

// Kiểm tra tuổi vào lớp 10 
let age = Number(prompt("Nhập tuổi của bạn:"));

if (age < 15) {
    alert ("Bạn chưa đủ tuổi vào lớp 10");
} else if (age === 15) {
    alert ("Bạn đủ tuổi vào lớp 10");
} else {
    alert ("Bạn đã đủ tuổi vào lớp 10");
}

// Kiểm tra số lớn hơn hay bé hơn 0
let x = Number(prompt("Nhập 1 số nguyên:"));
if (x > 0) {
    alert ("Đây là số lớn hơn 0")
} else if ( x < 0) {
    alert ("Đây là số bé hơn 0")
} else {
    alert ("Đây là số bằng 0")
}

// Tìm số lớn nhất trong 3 số
let inputa = Number(prompt ("Nhập số thứ nhất:"));
let inputb = Number(prompt ("Nhập số thứ hai:"));
let inputc = Number(prompt ("Nhập số thứ ba:"));

if (inputa >= inputb && inputa >= inputc) {
    alert ("Số lớn nhất là số:" + inputa)
} else if (inputb >= inputa && inputb >= inputc) {
    alert ("Số lớn nhất là số:" + inputb)
} else {
    alert ("Số lớn nhất là số:" + inputc)
}

// Xếp loại học lực học sinh

let test = Number(prompt ("Mời nhập điểm số:"))
let midtest = Number(prompt ("Mời nhập điểm số"))
let exam = Number(prompt ("Mời nhập điểm số"))

let average = ((test + midtest + exam) / 3)

if (average >= 9.5) {
    alert ("Điểm Trung bình" + average.toFixed + "/nXếp hạng : Xuất Sắc")
} else if (average >= 8) {
    alert ("Điểm Trung bình" + average.toFixed + "/nXếp hạng : Giỏi")
} else if (average >= 7) {
    alert ("Điểm Trung bình" + average.toFixed + "/nXếp hạng : Khá")
} else if (average >= 5.5) {
    alert ("Điểm Trung bình" + average.toFixed + "/nXếp hạng : Trung Bình")
} else {
    alert ("Điểm Trung bình" + average.toFixed + "/nXếp hạng : Yếu")
}