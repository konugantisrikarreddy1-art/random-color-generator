const btn = document.getElementById("btn");
const colorText = document.getElementById("color-code");

// Hexadecimal characters
const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

btn.addEventListener("click", () => {
    let hexColor = "#";
    
    // Loop 6 times to generate a 6-digit hex code
    for (let i = 0; i < 6; i++) {
        hexColor += hex[getRandomNumber()];
    }

    // Apply the color to the background and the text
    document.body.style.backgroundColor = hexColor;
    colorText.textContent = hexColor;
});

function getRandomNumber() {
    return Math.floor(Math.random() * hex.length);
}