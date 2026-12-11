console.log('this is tic tac toe game!');
const cells = document.querySelectorAll(".cell");
const turn = {
      player: 1 // 2
    , symbol : "X"  //"O"
};
const winningPatterns = 
[[0,1,2],[0,3,6],[0,4,8]
,[1,4,7]
,[2,4,6],[2,5,8]
,[3,4,5]
,[6,7,8]];

const board = 
[['','','',
    '','','',
    '','','']];
let wonPattern = [];
function switchTurn(){
    if (turn.player === 1){
        turn.player = 2;
        turn.symbol = 'O';
    }else{
        turn.player = 1;
        turn.symbol = 'X';
    }
}
function evaluateGameforWinner(){
    for (const winPattern of winningPatterns){
        const [x,y,z] = winPattern; // [0,1,2] x = 0, y = 1, z = 2
        if(board[x] !== '' && board[x] === board[y] && board[y] === board[z]){
            if (board[x] === "X"){
            // player 1 won
            wonPattern = winPattern;
            return 1;
            }else if (board[x] === "O"){
            // player 2 won
            wonPattern = winPattern;
            return 2;
            }
        }
    }
    return 0;
}
function renderPlayerTurn(){
    const turnElement = document.getElementById('turn');
    turnElement.innerText = `player ${turn.player}'s turn`;
}
function renderPlayerWin(winningPlayer){
    const turnElement = document.getElementById('turn');
    turnElement.innerText = `player ${winningPlayer} won!`;
    cells.forEach((cell) => {
    if (wonPattern.includes(Number(cell.dataset.idx))){
        cell.style.backgroundColor = "lightgreen";
    };
}); 
}
function disableRemainingButtons(){
    cells.forEach((cell) => {
        cell.disabled = true;
    });     
}
function clickHandler(e){
    let cellElement =  e.target;
    const index = cellElement.dataset.idx;
    board[index] =  turn.symbol;
    cellElement.innerText = turn.symbol;
    cellElement.disabled = true;
    const winningPlayer = evaluateGameforWinner();
    if(winningPlayer !== 0)
    {
        renderPlayerWin(winningPlayer);
        disableRemainingButtons();
        return;
    }
    switchTurn();
    renderPlayerTurn();
}


cells.forEach((cell) => {
    cell.addEventListener('click',clickHandler);
}); 