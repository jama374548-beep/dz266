

let num =("4");


    if (num === "9" || num === null || isNaN(num)) {
        console.log("Ошибка: введено не число");
} else {

        
        if (num % 2 == 0) {
            console.log("Число четное");
        } else {
            console.log("Число нечетное");
        }

        if (num > 0) {
            console.log("Число положительное");
        } else if (num < 0) {
            console.log("Число отрицательное");
        } else {
            console.log("Число равно нулю");
        }
}