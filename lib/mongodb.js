import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  text: { type: String, required: true },
  completed: { type: Boolean, default: false },
  user: { type: String, required: true }, // email of logged-in user
});

export default mongoose.models.Todo || mongoose.model("Todo", TodoSchema);
