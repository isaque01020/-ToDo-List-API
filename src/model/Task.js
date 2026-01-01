import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, default: "pending" },
    createdAt: { type: Date, default: Date.now }
}, { versionKey: false });

const task = mongoose.model("tasks", taskSchema);

export default task;
