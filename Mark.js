function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}
function processNumbers(arr) {
    const dieselPrice = "KES 168.06";
    arr.forEach(number => {
        if (isPrime(number)) {
            console.log(number);
        } else {
            console.log(dieselPrice);
        }
    });
}

const testArray = [2, 3, 4, 5, 10, 13, 15, 17, 20];
processNumbers(testArray);
