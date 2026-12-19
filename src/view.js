function h(tag, props, ...children) {
    return [tag, props, ...children]
}

function render(vnode) {
    if (vnode == null || vnode === false) return document.createTextNode("")
    if (typeof vnode !== "object") return document.createTextNode(String(vnode))

    if (typeof vnode[0] !== "string") {
        // A list of nodes -> fragment.
        const fragment = document.createDocumentFragment()
        appendChildren(fragment, vnode)
        return fragment
    }

    const [tag, props, ...children] = vnode
    const el = document.createElement(tag)
    applyProps(el, props)
    appendChildren(el, children)
    return el
}

function appendChildren(parent, children) {
    for (const child of children) {
        if (child == null || child === false) continue
        if (Array.isArray(child) && typeof child[0] !== "string") {
            appendChildren(parent, child)
        } else {
            parent.appendChild(render(child))
        }
    }
}

function applyProps(el, props) {
    if (!props) return
    for (const [key, value] of Object.entries(props)) {
        if (key === "class") {
            el.className = value
        } else if (key === "style" && typeof value === "object") {
            Object.assign(el.style, value)
        } else if (key.startsWith("on")) {
            el.addEventListener(key.slice(2).toLowerCase(), value)
        } else if (value === true) {
            el.setAttribute(key, "")
        } else if (value !== false && value != null) {
            el.setAttribute(key, value)
        }
    }
}

// --- Components -------------------------------------------------------------

function Board(game, onColumnClick) {
    const line = game.winner && game.winner !== "draw" ? findWinningLine(game.board, game.winner) : []
    const columns = []
    for (let col = 0; col < COLS; col++) {
        const landingRow = game.winner ? -1 : game.board.findLastIndex(row => row[col] === null)
        const fields = game.board.map((row, index) =>
            Field(row[col], line.includes(index * COLS + col), index === landingRow ? game.currentPlayer : null)
        )
        columns.push(h("div", { class: "column", onclick: () => onColumnClick(col) }, fields))
    }
    return h("div", { class: "board" }, columns)
}

function Field(color, winning, preview) {
    return h(
        "div",
        { class: "field" },
        color ? h("div", { class: `piece ${color}${winning ? " winning" : ""}` }) : null,
        preview ? h("div", { class: "preview " + preview }) : null,
    )
}

function animateDrop(col) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    // The first piece from the top is the one that just landed.
    const board = document.querySelector(".board")
    const piece = board.children[col].querySelector(".piece")
    const startY = board.getBoundingClientRect().top - piece.getBoundingClientRect().bottom
    piece.animate(
        [{ transform: `translateY(${startY}px)` }, { transform: "translateY(0)" }],
        { duration: 280, easing: "ease-in" }
    )
}

function Status(game) {
    let text
    if (game.winner === "draw") {
        text = "Unentschieden!"
    } else if (game.winner) {
        text = game.winner === "red" ? "Rot hat gewonnen!" : "Blau hat gewonnen!"
    } else {
        text = game.currentPlayer === "red" ? "Rot ist am Zug." : "Blau ist am Zug."
    }
    const marker = game.winner === "draw" ? null : h("span", { class: "marker " + game.currentPlayer })
    return h("p", { id: "turn", role: "status" }, marker, text)
}
