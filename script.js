// ========= CHARADES DATA =========
const charades = {
  food: ["Bunny Chow", "Pap", "Braai", "Rooibos Tea", "Kota", "Inyama Yenhloko", "Biltong"],
  music: ["Kwaito", "Amapiano", "Gospel", "House", "Maskandi", "Gqom", "South African Jazz"],
  places: ["Table Mountain", "Mabopane", "Kruger Park", "Vilakazi Street", "KZN", "Jozi"]
};

// ========= DOM ELEMENTS =========
const charadeDiv = document.getElementById("charade");
const categorySelect = document.getElementById("category");
const charadeBtn = document.getElementById("charadeBtn");
const resetBtn = document.getElementById("resetBtn");
const timerDisplay = document.getElementById("timer");
const scoreDisplay = document.getElementById("score");

// ========= STATE =========
let score = 0;
let timeLeft = 30;
let timerInterval = null;

// ========= FUNCTIONS =========
function getCharade() {
  const category = categorySelect.value;
  const pool =
    category === "all"
      ? [...charades.food, ...charades.music, ...charades.places]
      : charades[category];

  const random = Math.floor(Math.random() * pool.length);
  const newCharade = pool[random];

  charadeDiv.textContent = newCharade;
  charadeDiv.classList.remove("animate");
  void charadeDiv.offsetWidth; // reset animation
  charadeDiv.classList.add("animate");
}

function startTimer() {
  clearInterval(timerInterval);
  timeLeft = 30;
  timerDisplay.textContent = `⏳ Time left: ${timeLeft}s`;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `⏳ Time left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      charadeDiv.textContent = "⏰ Time's up!";
    }
  }, 1000);
}

function updateScore() {
  score++;
  scoreDisplay.textContent = `🏆 Score: ${score}`;
}

function resetGame() {
  clearInterval(timerInterval);
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = `🏆 Score: 0`;
  timerDisplay.textContent = `⏳ Time left: 30s`;
  charadeDiv.textContent = "Click “Get Charade” to start!";
}

// ========= EVENT LISTENERS =========
charadeBtn.addEventListener("click", () => {
  getCharade();
  startTimer();
  updateScore();
});

resetBtn.addEventListener("click", resetGame);

categorySelect.addEventListener("change", resetGame);




