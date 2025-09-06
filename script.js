let userScore=0;
let compScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScoreP = document.querySelector("#user-score");
const compScoreP = document.querySelector("#comp-score");


const drawGame = () =>{
    msg.innerText = "Game is Draw. Play again..!"
    msg.style.backgroundColor = "#31393C";
}

const genComCh = () =>{
    const option =["rock","paper","scissor"];
    const ranIdx=Math.floor(Math.random()*3);
    return option[ranIdx];
}

const showWinner = (userWin, userChoice, comCh) =>{
    if(userWin){
        userScore++;
        userScoreP.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${comCh}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compScoreP.innerText = compScore;
        msg.style.backgroundColor = "red";
        msg.innerText = `You lose. ${comCh} beats your ${userChoice}`;
    }
}


const playGame = (userChoice) =>{
    //generate computer choice
    const comCh=genComCh();

    if(userChoice === comCh){
        //draw game
        drawGame();
    }else{
        let userWin =true;

        if(userChoice==="rock"){
            //paper,scissor
            userWin = comCh === "paper" ? false : true;
        }else if(userChoice==="paper"){
            //rock,scissor
            userWin = comCh === "scissor" ? false : true;
        }else{
            //rock,paper
            userWin = comCh === "rock" ? false : true;
        }

        showWinner(userWin , userChoice, comCh);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});