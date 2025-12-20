const containerBoard = document.querySelector(".container-board");
const cellElement = document.querySelectorAll(".cell");
const containerWinner = document.querySelector(".container-winner");
const showWinner = document.querySelector(".show-winner");
const buttonRestart = document.querySelector(".button-restart");

let isCircleTurn;

const winningCombination = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],

];

const startGame = () => {
    isCircleTurn = false;

    for(const  cell of cellElement) {
        cell.classList.remove("circle");
        cell.classList.remove("x");
        cell.removeEventListener("click", handleClick);
        cell.addEventListener("click", handleClick, { once: true} );
    };

    setBoardHoverClass();
    containerWinner.classList.remove("show-winning-message");
};

const endGame = (isDraw) => {
    if(isDraw) {
        showWinner.textContent = "Empate!";
    }
    else{
        showWinner.textContent = isCircleTurn ? "O Venceu!" : "X Venceu!";
    }
    containerWinner.classList.add("show-winning-message");
}

const checkPorWin = (currentPlayer) => {
    return winningCombination.some((conbination) => {
        return conbination.every((index) => {
            return cellElement[index].classList.contains(currentPlayer)
        });
    });
};

const checkForDraw = () => {
    return [...cellElement].every((cell) => {
        return cell.classList.contains("x") || cell.classList.contains("circle");
    });
};

const placeMark = (cell, classToAdd) => {
    cell.classList.add(classToAdd);
};

const setBoardHoverClass = () => {
    containerBoard.classList.remove("circle");
    containerBoard.classList.remove("x");

    if(isCircleTurn) {
        containerBoard.classList.add("circle");
    }
    else{
        containerBoard.classList.add("x");
    };
};

const swapTurn = () => {
    isCircleTurn = !isCircleTurn;

    setBoardHoverClass();
};

const handleClick = (event) => {
    //colocar a marca (x ou circulo)
    const cell = event.target;
    const classToAdd = isCircleTurn ? "circle" : "x";

    placeMark(cell, classToAdd);

    //Verificar por vitoria
    const isWin = checkPorWin(classToAdd);

    //Verificar por empate
    const isDraw = checkForDraw();

    if(isWin) {
        endGame(false);
    }
    else if(isDraw) {
        endGame(true);
    }
    else{
        swapTurn();
    };
};

startGame();

buttonRestart.addEventListener("click", startGame);

