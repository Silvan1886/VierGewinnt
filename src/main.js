import { createGame, drop } from "./model.js"
import { render, h, Board, Status } from "./view.js"

const STORAGE_KEY = "vier-gewinnt"

const saved = load()
let game = saved?.game ?? createGame()
let history = saved?.history ?? []

function onColumnClick(col) {
    const next = drop(game, col)
    if (!next) return

    history.push(game)
    game = next
    save()
    mount()
}

function onUndo() {
    if (history.length === 0) return
    game = history.pop()
    save()
    mount()
}

function onNewGame() {
    game = createGame()
    history = []
    save()
    mount()
}

function App() {
    return h(
        "div",
        null,
        h("h1", null, "Vier gewinnt"),
        Status(game),
        Board(game, onColumnClick),
        h(
            "div",
            { class: "controls" },
            h("button", { id: "new-game", type: "button", onclick: onNewGame }, "Neues Spiel"),
            h(
                "button",
                { id: "undo", type: "button", onclick: onUndo, disabled: history.length === 0 },
                "Rückgängig",
            ),
        ),
    )
}

function mount() {
    document.querySelector("#app").replaceChildren(render(App()))
}

function save() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ game, history }))
    } catch {
        // Storage unavailable (e.g. private mode) — keep playing without persistence.
    }
}

function load() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

mount()
