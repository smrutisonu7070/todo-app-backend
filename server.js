require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Todo = require("./models/Todo");

app.get("/todos", async (req, res) => {

    const todos = await Todo.find();

    res.json(todos);

});

app.post("/todos", async (req, res) => {

    const todo = new Todo({

        title: req.body.title

    });

    await todo.save();

    res.json(todo);

});

app.delete("/todos/:id", async (req, res) => {

    await Todo.findByIdAndDelete(req.params.id);

    res.json({
        message: "Deleted"
    });

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});