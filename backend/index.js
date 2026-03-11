require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.send("Student API running");
});

// GET students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
    });
});

// ADD student
app.post("/students", (req, res) => {
    const { first_name, last_name, email, mobile, dob } = req.body;

    const sql = `
        INSERT INTO students (first_name, last_name, email, mobile, dob)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [first_name, last_name, email, mobile, dob], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student added successfully", id: result.insertId });
    });
});

// UPDATE student
app.put("/students/:id", (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, email, mobile, dob } = req.body;

    const sql = `
        UPDATE students
        SET first_name=?, last_name=?, email=?, mobile=?, dob=?
        WHERE id=?
    `;

    db.query(sql, [first_name, last_name, email, mobile, dob, id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Student updated" });
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});