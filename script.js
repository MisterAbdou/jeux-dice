'use strict';
let Score0El = document.querySelector('#score--0');
let Score1El = document.getElementById('score--1');

let player0El = document.querySelector('.player--0');
let player1El = document.querySelector('.player--1');

let courant0El = document.querySelector('#courant--0');
let courant1El = document.querySelector('#courant--1');

let btnNew = document.getElementById('btn--new');
let btnRoll = document.getElementById('btn--roll');
//  let btnHold  = document.getElementById('btn--hold');


let Dice = document.querySelector('.dice');
let scores = [0, 0];
let CurrentScore = 0;
let ActivePlayer = 0;
courant0El.textContent = 0;
courant1El.textContent = 0;
let playing = true;


const switchPlayer = function () {
     ActivePlayer = ActivePlayer == 0 ? 1 : 0;

     player0El.classList.toggle('player--active');
     player1El.classList.toggle('player--active');
}
const NewGame = function () {
     scores = [0, 0];
     CurrentScore = 0;
     courant0El.textContent = 0;
     courant1El.textContent = 0;
     Score0El.textContent = 0;
     Score1El.textContent = 0;
     Dice.classList.add('hidden');
     document.querySelector(`.player--${ActivePlayer}`).classList.remove('player--winner');
     document.querySelector(`.player--${ActivePlayer}`).classList.add('player--active');
     ActivePlayer = 0;
     playing = true;
}
Dice.classList.add('hidden');

btnRoll.addEventListener('click', function () {
     // on genere un nombre aleatoire
     if (playing) {
          const dice = Math.trunc(Math.random() * 6) + 1;
          Dice.classList.remove('hidden');
          Dice.src = `dice-${dice}.png`;
          if (dice != 1) {// 
               scores[ActivePlayer] += dice;
               document.getElementById(`courant--${ActivePlayer}`).textContent = scores[ActivePlayer];
               if (scores[ActivePlayer] >= 20) {
                    // le jeu est termine .on affiche le gagnant
                    Dice.classList.add('hidden');
                    document.querySelector(`#score--${ActivePlayer}`).textContent = scores[ActivePlayer];
                    document.querySelector(`.player--${ActivePlayer}`).classList.add('player--winner');
                    document.querySelector(`.player--${ActivePlayer}`).classList.remove('player--active');
                    ActivePlayer = ActivePlayer === 0 ? 1 : 0;
                    document.querySelector(`#score--${ActivePlayer}`).textContent = scores[ActivePlayer];
                    ActivePlayer = ActivePlayer === 0 ? 1 : 0;
                    playing = false;
               } else {
                    switchPlayer();
               }
          } else {
               scores[ActivePlayer] = 0;
               document.getElementById(`courant--${ActivePlayer}`).textContent = scores[ActivePlayer];
               switchPlayer();
          }
     }
});

btnNew.addEventListener('click', NewGame);

