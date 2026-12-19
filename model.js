const ROWS = 6
const COLS = 7

function createGame() {
    return {
        board: emptyBoard(),
        currentPlayer: "red",
        winner: null,
    }
}

function emptyBoard() {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(null))
}

function otherPlayer(player) {
    return player === "red" ? "blue" : "red"
}

function drop(game, col) {
    if (game.winner || col < 0 || col >= COLS) return null

    for (let row = ROWS - 1; row >= 0; row--) {
        if (game.board[row][col] !== null) continue

        const board = game.board.map((r) => [...r])
        const player = game.currentPlayer
        board[row][col] = player

        const winner = findWinningLine(board, player).length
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

function findWinningLine(board, player) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1],
    ]

    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if (board[row][col] !== player) continue
            for (const [dr, dc] of directions) {
                const line = []
                for (let step = 0; step < 4; step++) {
                    const r = row + dr * step
                    const c = col + dc * step
                    if (!matches(board, r, c, player)) break
                    line.push(r * COLS + c)
                }
                if (line.length === 4) return line
            }
        }
    }
    return []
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

function isFull(board) {
    return board.every((row) => row.every((cell) => cell !== null))
}
