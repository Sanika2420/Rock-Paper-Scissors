let userScore=0;
let compScore=0;

const choices =document.querySelectorAll(".choice");

const msg =document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");



const gencompchoice = () => {
    // rock papar scissors
    const options = ["rock", "paper", "scissors"];
    const randIdx= Math.floor(Math.random() * 3);
    return options[randIdx];

}

const drawGame = () => {
    
     msg.innerText= "Game was draw play again"
     msg.style.backgroundColor = "#081b31";
}

const showWinner = (userWin, userchoice, compchoice) => {
    if(userWin){
       userScore++;
       userscorepara.innerText=userScore;
        msg.innerText= `You Win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    }else{
        compScore++;
        compscorepara.innerText =compScore;
         msg.innerText= `You lose  ${compchoice} beats your ${userchoice}`
         msg.style.backgroundColor = "red";
    }
}

const playGame = (userchoice) => {
    const compchoice =  gencompchoice();
    

    if(userchoice === compchoice){
        drawGame();
    } else{
        let userWin = true;
        if(userchoice === "rock"){
           userWin = compchoice === "paper" ? false : true;
        } else if (userchoice === "paper"){
           userWin = compchoice === "scissors" ? false: true;
        } else {
            userWin = compchoice === "rock" ? false : true;
        }

        showWinner(userWin, userchoice, compchoice)

    }

};

choices.forEach((choice) => {
    
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id"); 
        playGame(userchoice)

    });
});