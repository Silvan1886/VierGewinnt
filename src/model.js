export const ROWS = 6
export const COLS = 7

export function createGame() {
    return {
        board: emptyBoard(),
        currentPlayer: "red",
        winner: null,
    }
}

function emptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null))
}

export function otherPlayer(player) {
    return player === "red" ? "blue" : "red"
}

export function drop(game, col) {
    if (game.winner || col < 0 || col >= COLS) return null

    for (let row = ROWS - 1; row >= 0; row--) {
        if (game.board[row][col] !== null) continue

        const board = game.board.map((r) => [...r])
        const player = game.currentPlayer
        board[row][col] = player

        const winner = checkWin(board, row, col, player)
            ? player
            : isFull(board)
                ? "draw"
                : null

        return {
            board,
            currentPlayer: winner ? player : otherPlayer(player),
            winner,
        }
    }

    return null // column is full
}

export function checkWin(board, row, col, player) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1],
    ]

    for (const [dr, dc] of directions) {
        let count = 1

        for (let step = 1; step < 4; step++) {
            if (matches(board, row + dr * step, col + dc * step, player)) count++
            else break
        }

        for (let step = 1; step < 4; step++) {
            if (matches(board, row - dr * step, col - dc * step, player)) count++
            else break
        }

        if (count >= 4) return true
    }

    return false
}

function matches(board, row, col, player) {
    return (
        row >= 0 &&
        row < ROWS &&
        col >= 0 &&
        col < COLS &&
        board[row][col] === player
    )
}

export function isFull(board) {
    return board.every((row) => row.every((cell) => cell !== null))
}
