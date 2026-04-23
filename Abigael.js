// Generating the random numbers
function generateRandomNumbers() {
    let numbers = [];
    for (let i = 0; i < 13; i++){
        let randomNum = Math.floor(Math.random() * 100) + 1;
        numbers.push(randomNum);
    }
    return numbers;
}
const myNumbers = generateRandomNumbers();
console.log(myNumbers)

// GETTING EVEN NUMBERS
const evenNumbers = myNumbers.filter(num => num % 2 === 0);
console.log(evenNumbers)

// GETTING ODD NUMBERS
const oddNumbers = myNumbers.filter((num) => num % 2 !== 0);
console.log(oddNumbers);
