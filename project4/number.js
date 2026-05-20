let randomNumber=(parseInt(Math.random()*100+1));
const submit=document.querySelector("#subt")
const userInput=document.querySelector("#guessField")
const guesslot=document.querySelector(".guesses")
const remaining=document.querySelector(".lastResult")
const lowOrHi=document.querySelector(".lowOrHi")
const stratover=document.querySelector(".resultParas")

const p=document.createElement("p")

let prevguess = [];
let numguesses = 1;
let playgame = true;
 if(playgame){
    submit.addEventListener("click",function(e){
        e.preventDefault()
       const guess = parseInt(userInput.value)
       console.log(guess)
       validateguess(guess)
    })
 }

function validateguess(guess){
 //
 if(isNaN(guess)){
    alert("please enter a valid number")
 }
 else if(guess<1){
    alert("please enter a number more than 1")
 }
 else if(guess>100){
    alert("please enter a number less than 100")
 }
 else{
    prevguess.push(guess)
    if(numguesses===11){
        displayguess(guess);
        displaymessage(`GameOver! Random Number Was ${randomNumber}`);
        endgame()
    }
    else{
        displayguess(guess)
        checkguess(guess)
    }
 }
}

function checkguess(guess){
    if(guess===randomNumber){
        displaymessage("You Guessed Right")
        endgame()
    }
    else if(guess<randomNumber){
        displaymessage("Number is Too Low")
    }
    else if(guess>randomNumber){
        displaymessage("Number is Too High")
    }
}
function displayguess(guess){
    userInput.value=''
    guesslot.innerHTML += `${guess},`
    numguesses++;
    remaining.innerHTML=`${11 - numguesses}`;
}

function displaymessage(message){
    lowOrHi.innerHTML=`<h2>${message}</h2>`
}

function newgame(){
    const newgamebutton = document.querySelector("#newgame")
    newgamebutton.addEventListener("click",function(e){
      randomNumber=parseInt(Math.random()*100+1); 
      prevguess = []
      numguesses = 1
      guesslot.innerHTML = ''
      remaining.innerHTML = `${11-numguesses}`
      userInput.removeAttribute("disabled")
      stratover.removeChild("p") 
      playgame=true;
    })
}

function endgame(){
    userInput.value=''
    userInput.setAttribute("disabled","")
    p.classList.add("button")
    p.innerHTML=`<h2 id="newgame">Start New Game</h2>`
    stratover.appendChild(p)
    playgame=false;
    newgame()
}

