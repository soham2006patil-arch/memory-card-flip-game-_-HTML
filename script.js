const startScreen=document.querySelector(".start-screen");
const gameScreen=document.querySelector(".game-screen");
const overScreen=document.querySelector(".over-screen");

const startBtn=document.getElementById("startBtn");
const restartBtn=document.getElementById("restartBtn");
const playAgain=document.getElementById("playAgain");

const board=document.getElementById("board");
const scoreEl=document.getElementById("score");
const timeEl=document.getElementById("time");
const finalScore=document.getElementById("finalScore");

let symbols=["🍎","🍌","🍒","🍇","🍉","🍍","🥝","🍑"];
let firstCard=null;
let secondCard=null;
let lock=false;
let score=0;
let time=60;
let timer;

startBtn.onclick=startGame;
restartBtn.onclick=startGame;
playAgain.onclick=startGame;

function startGame(){
startScreen.classList.remove("active");
overScreen.classList.remove("active");
gameScreen.classList.add("active");

board.innerHTML="";
score=0;
time=60;
scoreEl.textContent=score;
timeEl.textContent=time;

setupCards();
startTimer();
}

function startTimer(){
clearInterval(timer);
timer=setInterval(()=>{
time--;
timeEl.textContent=time;
if(time===0) endGame();
},1000);
}

function endGame(){
clearInterval(timer);
gameScreen.classList.remove("active");
overScreen.classList.add("active");
finalScore.textContent=score;
}

function setupCards(){
let gameSymbols=[...symbols,...symbols].sort(()=>0.5-Math.random());

gameSymbols.forEach(sym=>{
const card=document.createElement("div");
card.className="card";
card.innerHTML=`
<div class="card-face front"></div>
<div class="card-face back">${sym}</div>
`;
card.dataset.value=sym;
card.onclick=flipCard;
board.appendChild(card);
});
}

function flipCard(){
if(lock||this.classList.contains("flip")) return;

this.classList.add("flip");

if(!firstCard){
firstCard=this;
return;
}

secondCard=this;
checkMatch();
}

function checkMatch(){
if(firstCard.dataset.value===secondCard.dataset.value){
score+=10;
scoreEl.textContent=score;
resetTurn();
}else{
lock=true;
setTimeout(()=>{
firstCard.classList.remove("flip");
secondCard.classList.remove("flip");
resetTurn();
},700);
}
}

function resetTurn(){
firstCard=null;
secondCard=null;
lock=false;
}
