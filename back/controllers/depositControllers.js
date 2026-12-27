import Deposit from "../models/depositModel.js";
import Goal from "../models/goalModel.js";

const getAllDeposits = async (req, res) => {
  const deposits = await Deposit.find({ userId: req.user.id });

  res.json(deposits);
};

const getDeposits = async (req, res) => {
  const { goalId } = req.params;

  const goal = await Goal.findOne({ _id: goalId, userId: req.user.id });

  if (!goal) return res.status(404).json({ message: "Goal not found!" });

  const deposits = await Deposit.find({ goalId }).sort({ createdAt: -1 });

  res.json(deposits);
};

const createDeposit = async (req, res) => {
  const { amount, note } = req.body;
  const { goalId } = req.params;

  if (!amount || amount <= 0)
    return res.status(400).json({ message: "Amount must be greater than 0!" });

  const goal = await Goal.findOne({ _id: goalId, userId: req.user.id });

  if (!goal) return res.status(404).json({ message: "Goal not found!" });

  const newDeposit = await Deposit.create({
    amount,
    note,
    goalId,
    userId: req.user.id,
  });

  res.status(201).json({ newDeposit, message: "Deposit added!" });
};

export { getAllDeposits, getDeposits, createDeposit };
