import express from "express";
import todos from "./toDos.js";

const router = express.Router();

// filter by category and get all todos
router.get("/", (req, res) => {
  const { completed } = req.query;

  // returns all todos
  if (completed === undefined) {
    return res.status(200).json({
      message: "returning all todo items",
      data:todos
    });
  }
  // filter all todos
  const filterStatus = completed === "true";
  const taskCompleted = todos.filter((item) => item.completed === filterStatus);

  res.status(200).json({
    message:"filtered task",
    data:taskCompleted
  });
});

// get single todo
router.get("/:id", (req, res) => {
  const { id } = req.params;

  const todo = todos.find((item) => item.id === parseInt(id));

  if (!todo) {
    res.status(404).json({
      message: "todo not found",
    });
  }
  res.status(200).json(todo);
});

// to add a new todo
router.post("/", (req, res) => {
  const { task, completed } = req.body;

  if (!task || !completed) {
    res.status(400).json({
      message: "task and action required",
    });
  }
  const newToDo = { id: todos.length + 1, task, completed };
  todos.push(newToDo);

  res.status(201).json({
    message: "new todo added",
    data: newToDo,
  });
});



// delete
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const index = todos.findIndex((item) => item.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({
      message: "todo not found",
    });
  }
  // splice(startIndex, deleteCount)
  const deletedTodo = todos.splice(index, 1);
  res.status(200).json({
    message: "todo deleted successfully",
    deleted: deletedTodo[0],
  });
});

export default router;
