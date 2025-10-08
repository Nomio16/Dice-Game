//global var
var activePlayer = 0;
var score = [ 0, 0];
var roundScore = 0;
var diceDom = document.querySelector(".dice");
NewGame();

function NewGame(){
    roundScore = 0;
    score = [0,0];
    diceDom.style.display = "none";
    document.getElementById("score-0").textContent = 0;
    document.getElementById("score-1").textContent = 0;    
    document.getElementById("current-0").textContent = 0;
    document.getElementById("current-1").textContent = 0;
    if(activePlayer === 1){
    document.querySelector(".player-0-panel").classList.add("active");
    document.querySelector(".player-1-panel").classList.remove("active");
    }
    document.querySelector(".player-"+activePlayer+"-panel").classList.remove("winner");
    document.getElementById("name-0").textContent = "Player 0";
    document.getElementById("name-1").textContent = "Player 1"
    activePlayer = 0;
}
function SwitchPlayer(){
    roundScore = 0;
    document.querySelector("#current-"+activePlayer).textContent = "0";    
    activePlayer = activePlayer === 1 ? 0 : 1;
    document.querySelector(".player-0-panel").classList.toggle("active");
    document.querySelector(".player-1-panel").classList.toggle("active");
    diceDom.style.display = "none";
}
//when roll dice clicked
document.querySelector(".btn-roll").addEventListener("click", function(){
    if(score[activePlayer]>=100){
        NewGame();
    }
    else{
        var diceNumber = Math.floor(Math.random()*6) +1;
        diceDom.style.display = "block";
        diceDom.src = "dice-"+ diceNumber +".png";
        if(diceNumber === 1){
            SwitchPlayer();
        }
        else{
            roundScore += diceNumber;
            document.querySelector("#current-"+activePlayer).textContent = roundScore;
        }
    }
})
//when hold is clicked
document.querySelector(".btn-hold").addEventListener("click", function(){
    score[activePlayer] += roundScore;
    document.querySelector("#score-"+activePlayer).textContent = score[activePlayer];
    if(score[activePlayer] >= 100){
        document.getElementById("name-"+activePlayer).textContent ="Winner!!!";
        document.querySelector(".player-"+activePlayer+"-panel").classList.add("winner");
    }
    else{
        SwitchPlayer();
    }
})

//when new game is clicked
document.querySelector(".btn-new").addEventListener("click", NewGame)