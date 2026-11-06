// =================== Constants ===================

let state = {
    board: [
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""],
        ["", "", "", "", "", "", ""]
    ]
}

// =================== Functions ===================
// Note Loric Hofmann 06.11.2026: Aus Prakikumsfolien
function elt(type, attrs, ...children) {
    let node = document.createElement(type)

    Object.keys(attrs).forEach(key => {
        node.setAttribute(key, attrs[key])
    })

    for (let child of children) {
        if (typeof child != "string")
            node.appendChild(child)
        else
            node.appendChild(document.createTextNode(child))
    }

    return node
}

function showBoard() {
    let board = document.querySelector(".board")

    board.innerHTML = ""

    for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 7; col++) {

            let field = elt("div", {class: "field"})

            if (state.board[row][col] == "r") {
                field.classList.add("red")
            }

            if (state.board[row][col] == "b") {
                field.classList.add("blue")
            }

            board.appendChild(field)
        }
    }
}


// =================== Executed Code ===================
showBoard()

setInterval(function() {

    let row = Math.floor(Math.random() * 6)
    let col = Math.floor(Math.random() * 7)

    let colors = ["", "r", "b"]

    let random = Math.floor(Math.random() * 3)

    state.board[row][col] = colors[random]

    showBoard()

}, 1000)