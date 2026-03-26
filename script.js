let gameSeq = [];
let userSeq = [];
let btns = ["red","blue","green","yellow"];

let level = 0;
let started = false;

let lvl = document.querySelector("#level");
let play = document.querySelector(".play");
let score = document.querySelector("#highScore");
let startBtn = document.querySelector(".startBtn");
let highScore = Number(localStorage.getItem("highScore")) || 0;
score.innerText = highScore;

let rulesBtn = document.querySelector(".rule");
let rulesBox = document.querySelector(".rules-box");
let closeBtn = document.querySelector(".closeRules");

let correctSound = new Audio("sounds/correct.mp3");
let wrongSound = new Audio("sounds/wrong.mp3");

rulesBtn.addEventListener("click", () => {
    rulesBox.classList.add("show");
});

closeBtn.addEventListener("click", () => {
    rulesBox.classList.remove("show");
});

startBtn.addEventListener("click", function () {
    if(!started){
        started = true;
        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 150);
}

function levelUp(){
    userSeq = [];
    level++;
    lvl.innerText = level;
    play.innerText = "";

    let idx = Math.floor(Math.random() * btns.length);
    let color = btns[idx];
    let randBtn = document.querySelector(`.${color}`);

    gameSeq.push(color);
    btnFlash(randBtn);
}

function userPress(){
    let btn = this;
    btnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

function checkAns(idx) {
    if (gameSeq[idx] === userSeq[idx]) {
        correctSound.currentTime = 0;
        correctSound.play();
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 500);
        }
    } 
    else {
        wrongSound.currentTime = 0;
        wrongSound.play();
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
            score.innerText = highScore;
        }

        play.innerHTML = `Game over! Your score was <b>${level}</b> Press Start to play again`;

        reset();
    }
}

let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", userPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    lvl.innerText = level; 
}