export function h(tag, props, ...children) {
    return [tag, props, ...children]
}

export function render(vnode) {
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

export function Board(game, onColumnClick) {
    const fields = game.board
        .map((row) => row.map((color, col) => Field(color, () => onColumnClick(col))))
        .flat()

    return h("div", { class: "board" }, fields)
}

function Field(color, onClick) {
    return h(
        "div",
        { class: "field", onclick: onClick },
        color ? h("div", { class: `piece ${color}` }) : null,
    )
}

export function Status(game) {
    let text
    if (game.winner === "draw") {
        text = "Unentschieden!"
    } else if (game.winner) {
        text = game.winner === "red" ? "Rot hat gewonnen!" : "Blau hat gewonnen!"
    } else {
        text = game.currentPlayer === "red" ? "Rot ist am Zug." : "Blau ist am Zug."
    }
    return h("p", { id: "turn", role: "status" }, text)
}
