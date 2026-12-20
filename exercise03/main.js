let count = 0
let number = 2
let result = ""

while (count < 20) {
    let Isprime = true
    
    for (let i = 2; i < number; i++) {
        if (number % i === 0) {
            Isprime = false;
        break;
        }
    }

    if (Isprime) {
        result += number + " ";
        count++
    }

    number++;
}
alert("20 số nguyên đầu tiên tìm thấy là:\n" + result);