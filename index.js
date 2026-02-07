// Function to filter even numbers from an array
function extractEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// Example usage
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = extractEvenNumbers(numbers);
console.log('Even Numbers:', evenNumbers);