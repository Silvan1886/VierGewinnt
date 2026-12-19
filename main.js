let game = createGame()
let history = []

function onColumnClick(col) {
    const next = drop(game, col)
    if (!next) return

    history.push(game)
    game = next
    mount()
    animateDrop(col)
}

function onUndo() {
    if (history.length === 0) return
    game = history.pop()
    mount()
}

function onNewGame() {
    game = createGame()
    history = []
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

mount()
