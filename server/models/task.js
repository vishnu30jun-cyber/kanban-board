import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    status: {
      type: String,
      enum: ["todo", "inprogress", "done"],
      default: "todo",
    },
    order: Number,
    updatedBy: String,
    version: { type: Number, default: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("Task", taskSchema);
