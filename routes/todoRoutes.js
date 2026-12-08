const express = require("express");
const {
  getTodos,
  addTodo,
  toggleTodo,
  deleteTodo,
  editTodo
} = require("../controllers/todoController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, getTodos);
router.post("/", auth, addTodo);

// actions via POST
router.post("/toggle/:id", auth, toggleTodo);
router.post("/delete/:id", auth, deleteTodo);
router.post("/edit/:id", auth, editTodo);

module.exports = router;
