let board = Array(9).fill().map((_, i) => String(i + 1));
let turn = "X";
let winner = null;

function checkWinner() {
    const winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], 
        [0, 3, 6], [1, 4, 7], [2, 5, 8], 
        [0, 4, 8], [2, 4, 6] 
    ];

    for (let condition of winConditions) {
        const line = board[condition[0]] + board[condition[1]] + board[condition[2]];
        if (line === "XXX") return "X";
        if (line === "OOO") return "O";
    }

    if (!board.some(cell => /^[1-9]$/.test(cell))) {
        return "draw";
    }
    return null;
}

function updateBoard() {
    const boardElement = document.getElementById('board');
    const statusElement = document.getElementById('status');
    boardElement.innerHTML = '';
    board.forEach((value, index) => {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.textContent = value.match(/^[1-9]$/) ? '' : value;
        if (!winner && value.match(/^[1-9]$/)) {
            cell.addEventListener('click', () => makeMove(index));
        }
        boardElement.appendChild(cell);
    });
    statusElement.textContent = winner 
        ? (winner === 'draw' ? "It's a draw!" : `Player ${winner} wins!`)
        : `Player ${turn}'s turn`;
}

function makeMove(index) {
    if (board[index].match(/^[1-9]$/) && !winner) {
        board[index] = turn;
        turn = turn === "X" ? "O" : "X";
        winner = checkWinner();
        updateBoard();
    } else {
        alert("Slot already taken or game is over!");
    }
}

function resetGame() {
    board = Array(9).fill().map((_, i) => String(i + 1));
    turn = "X";
    winner = null;
    updateBoard();
}

document.getElementById('reset').addEventListener('click', resetGame);
updateBoard();