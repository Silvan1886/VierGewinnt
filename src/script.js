const state = {
    board: [],
    currentPlayer: "red",
    winner: null
}

function newGame() {
    state.board = Array.from({length: 6}, () => Array(7).fill(""))
    state.currentPlayer = "red"
    state.winner = null
    showBoard()
}

function playColumn(col) {
    if (state.winner) return

    // Search from the bottom so the piece lands on the stack.
    for (let row = state.board.length - 1; row >= 0; row--) {
        if (state.board[row][col] === "") {
            state.board[row][col] = state.currentPlayer
            const player = state.currentPlayer

            if (checkWin(row, col, player)) {
                state.winner = player
            } else if (isBoardFull()) {
                state.winner = "draw"
            } else {
                state.currentPlayer = player === "red" ? "blue" : "red"
            }

            showBoard()
            return
        }
    }
}

// Checks whether the piece just placed at (row, col) completes four in a row.
function checkWin(row, col, player) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ]

    for (const [dr, dc] of directions) {
        let count = 1

        for (let step = 1; step < 4; step++) {
            if (matches(row + dr * step, col + dc * step, player)) count++
            else break
        }

        for (let step = 1; step < 4; step++) {
            if (matches(row - dr * step, col - dc * step, player)) count++
            else break
        }

        if (count >= 4) return true
    }

    return false
}

function matches(row, col, player) {
    return (
        row >= 0 &&
        row < state.board.length &&
        col >= 0 &&
        col < state.board[0].length &&
        state.board[row][col] === player
    )
}

function isBoardFull() {
    return state.board.every(row => row.every(cell => cell !== ""))
}

function showBoard() {
    const board = document.querySelector(".board")
    board.innerHTML = ""

    for (const row of state.board) {
        row.forEach((color, col) => {
            const field = document.createElement("div")
            field.className = "field"
            field.addEventListener("click", () => playColumn(col))

            if (color) {
                const piece = document.createElement("div")
                piece.classList.add("piece", color)
                field.appendChild(piece)
            }
            board.appendChild(field)
        })
    }

    const turn = document.querySelector("#turn")

    if (state.winner === "draw") {
        turn.textContent = "Unentschieden!"
    } else if (state.winner) {
        turn.textContent =
            state.winner === "red" ? "Rot hat gewonnen!" : "Blau hat gewonnen!"
    } else {
        turn.textContent =
            state.currentPlayer === "red" ? "Rot ist am Zug." : "Blau ist am Zug."
    }
}

document.querySelector("#new-game").addEventListener("click", newGame)
newGame()
