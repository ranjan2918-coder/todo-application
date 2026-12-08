const Todo = require("../models/Todo");

exports.getTodos = async (req, res) => {
  try {
    const userId = req.session.user?._id;
    const todos = await Todo.find({ user: userId }).sort({ createdAt: -1 });
    res.render("todos", { user: req.session.user, todos });
  } catch (err) {
    console.error("Error fetching todos:", err);
    res.render("todos", { user: req.session.user, todos: [] });
  }
};

exports.addTodo = async (req, res) => {
  try {
    const userId = req.session.user?._id;
    const task = (req.body.task || "").trim();
    if (!userId) return res.redirect("/login");
    if (!task) return res.redirect("/todos");

    await Todo.create({ user: userId, task, completed: false });
    res.redirect("/todos");
  } catch (err) {
    console.error("Error adding todo:", err);
    res.redirect("/todos");
  }
};

exports.toggleTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.redirect("/todos");
    if (todo.user.toString() !== req.session.user._id.toString()) {
      console.warn("Forbidden toggle attempt:", req.session.user._id);
      return res.status(403).redirect("/todos");
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.redirect("/todos");
  } catch (err) {
    console.error("Error toggling todo:", err);
    res.redirect("/todos");
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.redirect("/todos");
    if (todo.user.toString() !== req.session.user._id.toString()) {
      console.warn("Forbidden delete attempt:", req.session.user._id);
      return res.status(403).redirect("/todos");
    }
    await Todo.findByIdAndDelete(req.params.id);
    res.redirect("/todos");
  } catch (err) {
    console.error("Error deleting todo:", err);
    res.redirect("/todos");
  }
};

exports.editTodo = async (req, res) => {
  try {
    const newTask = (req.body.task || "").trim();
    if (!newTask) return res.redirect("/todos");

    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.redirect("/todos");
    if (todo.user.toString() !== req.session.user._id.toString()) {
      console.warn("Forbidden edit attempt:", req.session.user._id);
      return res.status(403).redirect("/todos");
    }

    todo.task = newTask;
    await todo.save();
    res.redirect("/todos");
  } catch (err) {
    console.error("Error editing todo:", err);
    res.redirect("/todos");
  }
};
