const groupAges = [18, 18, 18, 19]

// CALCULATING THE TOTAL
const totalAge = groupAges.reduce((accumulator, currentAge) => {
    return accumulator + currentAge;
}, 0);

console.log(totalAge)
// AVERAGE
const averageAge = totalAge / groupAges.length
console.log(averageAge)