import mongoose from "mongoose";

const todoModel = new mongoose.Schema(
  {
    todo: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    isCompete: {
      type: Boolean,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

const Todo = mongoose.model("Todo", todoModel);
export default Todo;
