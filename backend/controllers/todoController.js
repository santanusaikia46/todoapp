import Todo from "../models/Todo.js";

function checkEscalation(todo) {
    if (
        todo.dealiene &&
        new Date() > todo.deadline &&
        todo.status !== "completed"
    ) {
        todo.status = "escalated";
    }
}

export const createTodo = async (req, res) => {
    const {title, description, startDate, deadline, status} = req.body;

    const todo = await Todo.create({
        user: req.user,
        title,
        description,
        startDate,
        deadline,
        status,
    });

    res.json(todo);
}

export const getTodos = async (req, res) => {
    const todos = await Todo.find({ user: req.user });

    for (let todo of todos) {
        checkEscalation(todo);
        await todo.save();
    }
    res.json(todos);
};

export const updateTodo = async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: "Todo not found" });

    Object.assign(todo, req.body);
    // checkEscalation(todo);
    await todo.save();
    res.json(todo);
};

export const deleteTodo = async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
};