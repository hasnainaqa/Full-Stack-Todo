import express from "express";
import Todo from "../models/Todo.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.userId });
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", auth, async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.userId });
    res.status(200).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", auth, async (req, res) => {
  const { title, description } = req.body;
  try {
    const newTodo = new Todo({ title, description, user: req.userId });
    await newTodo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id", auth, async (req, res) => {
  const { title, description, status } = req.body;
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.userId });
    if (!todo)
      return res.status(404).json({ message: "Todo not found for this user" });

    if (title) todo.title = title;
    if (description) todo.description = description;
    if (status) todo.status = status;

    await todo.save();
    res.status(200).json(todo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });
    if (!todo)
      return res.status(404).json({ message: "Todo not found for this user" });

    res.status(200).json({ message: "Todo deleted", todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
