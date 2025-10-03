'use strict';


let score1 = 0, score2 = 0;
let player1Turn = true;

const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");
const dice1El = document.getElementById("dice1");
const dice2El = document.getElementById("dice2");
const messageEl = document.getElementById("message");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

rollBtn.addEventListener("click", () => {
  const roll = Math.floor(Math.random() * 6) + 1;

  if (player1Turn) {
    score1 += roll;
    dice1El.textContent = roll;
    score1El.textContent = score1;
    messageEl.textContent = "Player 2's turn";
  } else {
    score2 += roll;
    dice2El.textContent = roll;
    score2El.textContent = score2;
    messageEl.textContent = "Player 1's turn";
  }

  if (score1 >= 20) {
    messageEl.textContent = "Player 1 Wins!";
    rollBtn.disabled = true;
  } else if (score2 >= 20) {
    messageEl.textContent = "Player 2 Wins!";
    rollBtn.disabled = true;
  }

  player1Turn = !player1Turn;
});

resetBtn.addEventListener("click", () => {
  score1 = 0;
  score2 = 0;
  player1Turn = true;
  score1El.textContent = 0;
  score2El.textContent = 0;
  dice1El.textContent = "-";
  dice2El.textContent = "-";
  messageEl.textContent = "Player 1's turn";
  rollBtn.disabled = false;
});
