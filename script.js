let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score")

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("User choice is = ", userChoice);  
        randomChoice(userChoice);
    })
});


const randomChoice = (userChoice) => {
    let choice = ["paper", "rock", "scissor"]
    const compChoice = Math.floor(Math.random() * 3);
    // console.log("Computer choice = ", choice[compChoice]);  
    playGame(userChoice, choice[compChoice]);
}

const draw = () => {
    // console.log("Game is draw");
    msg.innerText = "Draw"
    msg.style.backgroundColor = "brown"
}

const playGame = (userChoice, compChoice) => {

    if (userChoice === compChoice) {
        //draw
        draw();
    } else {
        let userWin = true;
        if (userChoice === "paper") {
            userWin = compChoice === "rock" ? true : false;
        } else if (userChoice == "scissor") {
            userWin = compChoice === "rock" ? true : false;
        } else {
            userWin = compChoice === "scissor" ? true : false;
        }
        showWinner(userWin, userChoice, compChoice);
    }

}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin === true) {
        userScore++;
        msg.innerText = `You won! ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "green"
        // console.log("You won")
        userScorePara.innerText = userScore;

    } else {
        compScore++
        msg.innerText = `You lose! ${compChoice} beats ${userChoice}`
        // console.log("Comp won")
        msg.style.backgroundColor = "red"
        compScorePara.innerText = compScore;
    }
}