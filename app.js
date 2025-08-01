import { uzbekWords } from "./names.js";

const wordElement = document.getElementById("word");
const input = document.getElementById("input");
const timeElement = document.getElementById("time");
const scoreElement = document.getElementById("score");
const endMessage = document.getElementById("end-message");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");

let score = 0;
let time = 30;
let timerInterval;
let currentWord = "";

function getRandomWord() {
  return uzbekWords[Math.floor(Math.random() * uzbekWords.length)];
}

function setNewWord() {
  currentWord = getRandomWord();
  wordElement.textContent = currentWord;
  input.value = "";
}

function updateScore() {
  score++;
  scoreElement.textContent = score;
}

function updateTime() {
  time--;
  timeElement.textContent = time;
  if (time <= 0) {
    clearInterval(timerInterval);
    gameOver();
  }
}

function gameOver() {
  endMessage.classList.remove("hidden");
  finalScore.textContent = score;
  input.disabled = true;
}

function startGame() {
  score = 0;
  time = 30;
  scoreElement.textContent = score;
  timeElement.textContent = time;
  endMessage.classList.add("hidden");
  input.disabled = false;
  input.value = "";
  input.focus();
  setNewWord();

  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(updateTime, 1000);
}

input.addEventListener("input", () => {
  if (input.value.length === currentWord.length) {
    if (input.value === currentWord) {
      updateScore();
      time += 2; // bonus time
      setNewWord();
    } else {
      input.style.borderColor = "red";
      setTimeout(() => (input.style.borderColor = "#333"), 700);
      input.value = "";
    }
  }
});

restartButton.addEventListener("click", startGame);
window.onload = startGame;
