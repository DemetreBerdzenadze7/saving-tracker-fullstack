import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Goal name is required!"],
    trim: true,
  },
  targetAmount: {
    type: Number,
    required: [true, "Target amount is required!"],
    min: [1, "Target amount must be at least 1!"],
  },
  deadline: { type: Date },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const Goal = mongoose.model("Goal", goalSchema);

export default Goal;
