const state = {
    board: [],
    currentPlayer: "red"
}

function newGame() {
    state.board = Array.from({length: 6}, () => Array(7).fill(""))
    state.currentPlayer = "red"
    showBoard()
}

function playColumn(col) {
    // Search from the bottom so the piece lands on the stack.
    for (let row = state.board.length - 1; row >= 0; row--) {
        if (state.board[row][col] === "") {
            state.board[row][col] = state.currentPlayer
            state.currentPlayer = state.currentPlayer === "red" ? "blue" : "red"
            showBoard()
            return
        }
    }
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

    document.querySelector("#turn").textContent =
        state.currentPlayer === "red" ? "Rot ist am Zug." : "Blau ist am Zug."
}

document.querySelector("#new-game").addEventListener("click", newGame)
newGame()
