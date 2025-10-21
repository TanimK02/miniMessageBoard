const pool = require("./pool.js");

async function getAllMessages() {
    const { rows } = await pool.query(
        'SELECT id, author AS user, message AS text, added FROM messages'
    );
    return rows;
}

async function addMessage(author, message) {
    await pool.query(
        'INSERT INTO messages (author, message) VALUES ($1, $2)',
        [author, message]
    );
}

async function getMessage(id) {
    const { rows } = await pool.query(
        'SELECT id, author, message AS text, added FROM messages WHERE id = $1',
        [id]
    );
    return rows[0];
}

module.exports = {
    getAllMessages,
    addMessage,
    getMessage
};
