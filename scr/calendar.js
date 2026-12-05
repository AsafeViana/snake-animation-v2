const calendar = document.getElementById("calendar");

const levels = [
    "#161b22",
    "#0e4429",
    "#006d32",
    "#26a641",
    "#39d353"
];

const contributionLevels = [];

for (let i = 0; i < 140; i++) {
    contributionLevels.push((i * 7 + 3) % 5);
}

// Armazena todos os dias do calendário
const days = [];

// Posição inicial da cobrinha
let snakePosition = 0;
const snakeLength = 5;

for (let i = 0; i < 140; i++) {
    const day = document.createElement("div");

    const level = contributionLevels[i];
    const color = levels[level];

    day.classList.add("day");
    day.style.backgroundColor = color;

    // Informações de cada quadradinho
    const dayData = {
        element: day,
        position: i,

        // Identifica a posição na grade
        row: i % 7,
        column: Math.floor(i / 7),

        level: level,
        originalColor: color,
        visited: false,
        isSnake: false
    };

    days.push(dayData);

    // Identifica o quadradinho quando clicamos nele
    day.addEventListener("click", () => {
        console.log("Informações do dia:", dayData);
    });

    calendar.appendChild(day);
}

// Avança a posição da cobrinha
function moveSnake() {
    // Remove a aparência anterior da cobrinha
    days.forEach(day => {
        day.element.classList.remove("snake");

        // Recupera a cor original do quadradinho
        day.element.style.backgroundColor = day.originalColor;

        day.isSnake = false;
    });

    // Avança a posição da cabeça
    snakePosition++;

    // Desenha os segmentos da cobrinha
    for (let i = 0; i < snakeLength; i++) {
        const position = snakePosition - i;

        if (position >= 0 && position < days.length) {
            days[position].element.classList.add("snake");
            days[position].isSnake = true;
        }
    }
}

// Teste: movimenta a cobrinha ao clicar na página
document.addEventListener("click", moveSnake);