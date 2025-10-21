const { Router } = require("express");
const { getAllMessages, getMessage, addMessage } = require("../db/queries");
const router = Router();


router.get("/", async (req, res) => {
    const messages = await getAllMessages();
    res.render("index", { title: "Mini Messageboard", messages: messages })
})
router.get("/new", (req, res) => {
    res.render("form", {})
})
router.post("/new", async (req, res) => {
    const { text, name } = req.body;
    await addMessage(author = name, message = text)
    res.redirect("/");
})
router.get("/:id", async (req, res) => {
    const { id } = req.params;
    const message = await getMessage(id);
    res.render("message", message)
})

module.exports = router;