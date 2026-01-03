const quotes = [
  "Код работает — не трогай.",
  "Сначала оно не работает. Потом ты привыкаешь.",
  "Баг — это просто фича с плохой репутацией.",
  "Работает в проде — значит было правильно.",
  "Если всё понятно — ты что-то упустил.",
];

const quoteEl = document.getElementById("quote");
const generateBtn = document.getElementById("generate-btn");

function generateRandemQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteEl.textContent = randomQuote;
}

generateBtn.addEventListener("click", generateRandemQuote);

// generateRandemQuote();
