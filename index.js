// Guess Number Game

const min = 1;
const max = 100;
const answer = Math.floor(Math.random() * (max - min + 1) - min);

let attempts = 0;
let guess;
let running = true;

while (running) {
  guess = window.prompt(`Kindly Guess a Number Between ${min} - ${max}`);
  guess = Number(guess);

  if (isNaN(guess)) {
    window.alert(`Enter a valid Number!`);
  } else if (guess < min || guess > max) {
    window.alert(`Enter a number between ${min} and ${max}!`);
  } else {
    attempts++;
    if (guess < answer) {
      window.alert(`TOO LOW! TRY AGAIN`);
    } else if (guess > answer) {
      window.alert(`TOO HIGH! TRY AGAIN`);
    } else {
      window.alert(
        `CONGRATULATIONS! THE NUMBER WAS ${guess}. IT TOOK YOU ${attempts} ATTEMPTS`
      );
      running = false;
    }
  }
}
