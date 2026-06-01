let buttons = document.querySelectorAll(".box");
let msgContainer = document.querySelector(".msg-container");
let msgText = document.querySelector(".msg-text");
let playAgainBtn = document.querySelector(".play-again");
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let turn = "O";
let counter = 0;

newGame = () => {
    buttons.forEach((button) => {
        button.innerText = "";
        button.disabled = false;
    });
    msgContainer.classList.add("hide");
    turn = "O";
    counter = 0;
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        if (turn === "O") {
            button.innerText = "O";
            turn = "X";
        } else {
            button.innerText = "X";
            turn = "O";
        }
        button.disabled = true;
        counter++;
        let isWinner = checkWinner();
        if (counter === 9 && !isWinner) {
            msgText.innerText = "It's a draw!";
            msgContainer.classList.remove("hide");
            
        }
    });
    
});

checkWinner = () => {
    winPatterns.forEach((pattern) => {
        pos1 = buttons[pattern[0]].innerText;
        pos2 = buttons[pattern[1]].innerText;
        pos3 = buttons[pattern[2]].innerText;
        if (pos1 === pos2 && pos2 === pos3 && pos1 !== "") {
            msgText.innerText = pos1 + " wins!";
            msgContainer.classList.remove("hide");
            buttons.forEach((button) => {
            button.disabled = true;
        });
        return true;
        }
        
    });
    return false;
}

playAgainBtn.addEventListener("click", newGame);
