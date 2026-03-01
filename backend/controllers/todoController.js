import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
    const todo = await Todo.create({
        user: req.user,
        title: req.body.title,
    });
    res.json(todo);
};

export const getTodos = async (req, res) => {
    const todos = await Todo.find({ user: req.user });
    res.json(todos);
};

export const updateTodo = async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
};

export const deleteTodo = async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
};