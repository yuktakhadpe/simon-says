let gameseq = [];
let userseq = [];
let btns = ["yellow","red","blue","green"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");

//first step of the game :- game starts & calls other function to perform further tasks
document.addEventListener("keypress", function() {
    if( started == false)
        {
            console.log("started");
            started = true;

            levelUp(); //function which changes the level of the game
        }
})

function btnFlash(btn)
{
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 500);
}

function userFlash(btn)
{
    btn.classList.add("userFlash");
    setTimeout(function() {
        btn.classList.remove("userFlash");
    }, 500);
}

function levelUp ()
{
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let ranIdx = Math.floor(Math.random() * 4);
    let ranColor = btns[ranIdx];
    let ranBtn = document.querySelector(`.${ranColor}`);
    gameseq.push(ranColor);
    console.log(gameseq);
    btnFlash(ranBtn);
}

function reset() {
    started = false;
    gameseq = [];
    userseq = [];
    level = 0;
}

function checkAns() {

    let idx = userseq.length - 1;

    if(userseq[idx] == gameseq[idx])
        {
            if(userseq.length == gameseq.length)
                {
                    setTimeout(levelUp,1000);
                }
        }
    else {
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function() {
        document.querySelector("body").style.backgroundColor = "white";
        },1000)
        h2.innerHTML = `Your score was <b>${level} </b>! <br>Please press any key to restart`
        reset();
    }

}

function btnPress() {
    if(started == true)
        {
            let btn = this;
            userFlash(btn);

            userColor = btn.getAttribute("id");

            userseq.push(userColor);
            console.log(userseq);

            checkAns();
        }

    
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

