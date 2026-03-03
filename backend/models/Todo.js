import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"},
    title: {type: String, required: true},
    description: {type: String, required: true},
    status: {
        type: String,
        enum: [
            "not_started",
            "in_progress",
            "completed",
            "backlog",
            "escalated",
        ],
        default: "not_started",
    },
    startDate: {type: Date, default: Date.now},
    deadline: Date,
}, {    timestamps: true}
); 

export default mongoose.model("Todo", todoSchema);