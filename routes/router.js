const { Router } = require("express");

const router = Router();
const messages = [
    {
        text: "Hi there!",
        user: "Amando",
        added: new Date(),
        id: 1
    },
    {
        text: "Hello World!",
        user: "Charles",
        added: new Date(),
        id: 2
    }
];

router.get("/", (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages: messages })
})
router.get("/new", (req, res) => {
    res.render("form", {})
})
router.post("/new", (req, res) => {
    const { text, name } = req.body;
    messages.push({ text: text, user: name, added: new Date(), id: messages[messages.length - 1].id + 1 });
    res.redirect("/");
})
router.get("/:id", (req, res) => {
    const { id } = req.params;
    res.render("message", { text: messages[id].text, author: messages[id].author, added: messages[id].added })
})

module.exports = router;