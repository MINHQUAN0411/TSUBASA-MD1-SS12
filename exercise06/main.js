let userName = "";
let userAge = null;
let isRunning = true;

while (isRunning) {

    let choice = Number(prompt(
        "========== MENU ==========\n" +
        "1. Nhập tên người dùng\n" +
        "2. Nhập tuổi người dùng\n" +
        "3. In tên và tuổi\n" +
        "4. In bảng cửu chương\n" +
        "5. Kiểm tra số chẵn/lẻ\n" +
        "6. Tính tổng từ 1 đến N\n" +
        "7. In các số trong một dãy\n" +
        "8. Kiểm tra số nguyên tố\n" +
        "9. Đảo ngược chuỗi\n" +
        "10. Thoát chương trình\n" +
        "==========================\n" +
        "Nhập lựa chọn của bạn:"
    ));

    switch (choice) {

        // Lựa chọn 1: Nhập tên
        case 1: {
            userName = prompt("Nhập tên của bạn:");
            alert("Đã lưu tên thành công!");
            break;
        }

        // Lựa chọn 2: Nhập tuổi
        case 2: {
            let age2 = Number(prompt("Nhập tuổi của bạn:"));

            if (Number.isInteger(age2) && age2 > 0) {
                userAge = age2;
                alert("Đã lưu tuổi thành công!");
            } else {
                alert("Vui lòng nhập tuổi hợp lệ!");
            }

            break;
        }

        // Lựa chọn 3: In tên và tuổi
        case 3: {
            if (userName !== "" && userAge !== null) {
                alert(
                    "Tên: " + userName +
                    "\nTuổi: " + userAge
                );
            } else {
                alert("Vui lòng nhập cả tên và tuổi trước!");
            }

            break;
        }

        // Lựa chọn 4: Bảng cửu chương
        case 4: {
            let number4 = Number(prompt("Nhập số cần in bảng cửu chương:"));
            let result4 = "";

            if (Number.isInteger(number4)) {
                for (let i4 = 1; i4 <= 10; i4++) {
                    result4 += number4 + " x " + i4 +
                        " = " + (number4 * i4) + "\n";
                }

                alert(result4);
            } else {
                alert("Vui lòng nhập một số nguyên!");
            }

            break;
        }

        // Lựa chọn 5: Kiểm tra chẵn lẻ
        case 5: {
            let number5 = Number(prompt("Nhập một số:"));

            if (Number.isInteger(number5)) {
                if (number5 % 2 === 0) {
                    alert(number5 + " là số chẵn");
                } else {
                    alert(number5 + " là số lẻ");
                }
            } else {
                alert("Vui lòng nhập số nguyên!");
            }

            break;
        }

        // Lựa chọn 6: Tính tổng từ 1 đến N
        case 6: {
            let n6 = Number(prompt("Nhập số N:"));
            let total6 = 0;

            if (Number.isInteger(n6) && n6 > 0) {
                for (let i6 = 1; i6 <= n6; i6++) {
                    total6 += i6;
                }

                alert("Tổng từ 1 đến " + n6 + " là: " + total6);
            } else {
                alert("Vui lòng nhập số nguyên dương!");
            }

            break;
        }

        // Lựa chọn 7: In các số trong một dãy
        case 7: {
            let input7 = prompt("Nhập dãy số, cách nhau bằng dấu phẩy:");

            if (input7 !== null && input7.trim() !== "") {
                let numbers7 = input7.split(",");
                let result7 = "";

                for (let i7 = 0; i7 < numbers7.length; i7++) {
                    result7 += numbers7[i7].trim() + "\n";
                }

                alert("Các số trong dãy:\n" + result7);
            } else {
                alert("Bạn chưa nhập dãy số!");
            }

            break;
        }

        // Lựa chọn 8: Kiểm tra số nguyên tố
        case 8: {
            let number8 = Number(prompt("Nhập một số nguyên:"));
            let isPrime8 = true;

            if (Number.isInteger(number8) && number8 >= 2) {

                for (let i8 = 2; i8 < number8; i8++) {
                    if (number8 % i8 === 0) {
                        isPrime8 = false;
                        break;
                    }
                }

                if (isPrime8) {
                    alert(number8 + " là số nguyên tố");
                } else {
                    alert(number8 + " không phải số nguyên tố");
                }

            } else {
                alert("Vui lòng nhập số nguyên lớn hơn hoặc bằng 2!");
            }

            break;
        }

        // Lựa chọn 9: Đảo ngược chuỗi
        case 9: {
            let text9 = prompt("Nhập một chuỗi:");
            let reverse9 = "";

            if (text9 !== null) {
                for (let i9 = text9.length - 1; i9 >= 0; i9--) {
                    reverse9 += text9[i9];
                }

                alert("Chuỗi đảo ngược: " + reverse9);
            }

            break;
        }

        // Lựa chọn 10: Thoát
        case 10: {
            isRunning = false;
            alert("Đã thoát chương trình!");
            break;
        }

        // Lựa chọn không hợp lệ
        default: {
            alert("Lựa chọn không hợp lệ! Vui lòng chọn từ 1 đến 10.");
            break;
        }
    }
}