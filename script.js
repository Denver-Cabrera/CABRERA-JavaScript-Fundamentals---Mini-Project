document.getElementById('filterButton').addEventListener('click', () => {
    const input = document.getElementById('numberInput').value;
    // Split input by commas or spaces
    const numbers = input.split(/[,\s]+/).map(num => parseInt(num.trim(), 10));
    const validNumbers = numbers.filter(num => !isNaN(num));

    const resultDiv = document.getElementById('result');

    if (validNumbers.length === 0) {
        resultDiv.textContent = 'Error: Please enter at least one valid number.';
        resultDiv.style.color = 'red';
        return;
    }

    const evenNumbers = validNumbers.filter(num => num % 2 === 0);

    if (evenNumbers.length === 0) {
        resultDiv.textContent = 'Error: No even numbers found.';
        resultDiv.style.color = 'red';
        return;
    }

    resultDiv.textContent = `Even Numbers: ${evenNumbers.join(', ')}`;
    resultDiv.style.color = 'black';
});