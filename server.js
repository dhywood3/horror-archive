const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();

const db = new sqlite3.Database("./horror.db");

app.use(express.static(__dirname));

app.get("/movies", (req, res) => {

    db.all(
        "SELECT * FROM movies",
        [],
        (err, rows) => {

            if (err) {
                res.status(500).json(err);
                return;
            }

            res.json(rows);
        }
    );

});

app.get("/shorts", (req, res) => {

    db.all(
        "SELECT * FROM shorts",
        [],
        (err, rows) => {

            if (err) {
                res.status(500).json(err);
                return;
            }

            res.json(rows);
        }
    );

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});