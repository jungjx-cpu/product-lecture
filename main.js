const generateBtn = document.getElementById('generate-btn');
const themeBtn = document.getElementById('theme-btn');
const lottoNumbers = document.querySelectorAll('.number');

// Generate Lotto Numbers
generateBtn.addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        const randomNumber = Math.floor(Math.random() * 45) + 1;
        numbers.add(randomNumber);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

    lottoNumbers.forEach((number, index) => {
        number.textContent = sortedNumbers[index];
        number.style.backgroundColor = getNumberColor(sortedNumbers[index]);
        number.style.color = '#fff'; // White text for better contrast on colored balls
    });
});

function getNumberColor(number) {
    if (number <= 10) {
        return '#fbc400'; // Yellow
    } else if (number <= 20) {
        return '#69c8f2'; // Blue
    } else if (number <= 30) {
        return '#ff7272'; // Red
    } else if (number <= 40) {
        return '#aaa'; // Gray
    } else {
        return '#b0d840'; // Green
    }
}

// Dark Mode Toggle Logic
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

const currentTheme = localStorage.getItem('theme') || 'light';
setTheme(currentTheme);

themeBtn.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});
