
let score = JSON.parse(localStorage.getItem('score')) || {
wins: 0,
losses: 0,
ties: 0
};


updateScoreElement();



/* another default value
if(!score){score = {
wins = 0,
losses = 0,
ties = 0
};
}
*/
let isAutoPlaying = false;
let intervalId;


function autoPlay(){
   if(!isAutoPlaying){
 intervalId = setInterval(() => {
      playerMove = pickComputerMove();
       playGame(playerMove);
   }, 2000);
isAutoPlaying = true;
} else{
clearInterval(intervalId)
   isAutoPlaying = false;
}
}


document.querySelector('.js-rock-button').addEventListener('click', () => {
   playGame('Rock');
});

document.querySelector('.js-paper-button').addEventListener('click', () => {
   playGame('Paper');
});

document.querySelector('.js-scissors-button').addEventListener('click', () => {
   playGame('Scissors')
});

document.querySelector('.js-reset-button').addEventListener('click', () => {
   score.wins = 0;
score.losses = 0;
score.ties = 0;
localStorage.removeItem('score');
updateScoreElement();
});

document.querySelector('.js-autoplay-button').addEventListener('click', () => {
   autoPlay();
})

document.body.addEventListener('keydown', (event) => {
   if(event.key === 'r'){
      playGame('Rock')}
      else if(event.key === 'p'){
         playGame('Paper')
      }
      else if(event.key === 's'){
playGame('Scissors')
      }
   }
)

function playGame(playerMove){
const computerMove = pickComputerMove();
let result = '';

if(playerMove === 'Rock'){
if(computerMove === 'Rock'){result = 'Tie'}
else if(computerMove === 'Paper'){result = 'You lose'}
if(computerMove === 'Scissors'){result = 'You win'}
}

if(playerMove === 'Paper'){
if(computerMove === 'Rock'){result = 'You win'}
else if(computerMove === 'Paper'){result = 'Tie'}
if(computerMove === 'Scissors'){result = 'You lose'}
}

if(playerMove === 'Scissors'){
if(computerMove === 'Rock'){result = 'You lose'}
else if(computerMove === 'Paper'){result = 'You win'}
if(computerMove === 'Scissors'){result = 'Tie'}
}

if(result === 'You win'){
score.wins = score.wins + 1;
}
else if(result === 'You lose'){
score.losses = score.losses + 1;
}
else if(result === 'Tie'){
score.ties = score.ties + 1;
}

localStorage.setItem('score', JSON.stringify(score));

   updateScoreElement(); 

document.querySelector('.js-result').innerHTML = result;


document.querySelector('.js-move').innerHTML = `You <img src="image-folder/${playerMove}-emoji.png" class="move-icon"> 
   <img src="image-folder/${computerMove}-emoji.png" class="move-icon">  Computer`;

}


function updateScoreElement(){
document.querySelector('.js-score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;}




function pickComputerMove(){
const randomMove = Math.random();
let computerMove = ''
if(randomMove >= 0 && randomMove < 1/3){
computerMove = 'Rock';
}
else if(randomMove >= 1/3 && randomMove < 2/3){
computerMove = 'Paper';
}
else if(randomMove >= 2/3 && randomMove < 1){
computerMove = 'Scissors'
}
return computerMove;
}


