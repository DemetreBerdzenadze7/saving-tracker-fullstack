import mongoose from "mongoose";

const depositSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, "Amount is required!"],
    min: [0.01, "Amount must be greater than 0!"],
  },
  note: { type: String, trim: true },
  goalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Goal",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

const Deposit = mongoose.model("Deposit", depositSchema);

export default Deposit;
