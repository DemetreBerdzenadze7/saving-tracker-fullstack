import Goal from "../models/goalModel.js";
import Deposit from "../models/depositModel.js";

const goalNotFound = (res) => {
  res.status(404).json({ message: "Goal not found!" });
};

const getSavedAmount = (deposits) =>
  deposits.reduce((sum, deposit) => sum + deposit.amount, 0);

const getGoals = async (req, res) => {
  const [goals, deposits] = await Promise.all([
    Goal.find({ userId: req.user.id }),
    Deposit.find({ userId: req.user.id }),
  ]);

  const goalsWithSaved = goals.map((goal) => {
    const goalDeposits = deposits.filter(
      (deposit) => deposit.goalId.toString() === goal._id.toString(),
    );

    return { ...goal.toObject(), savedAmount: getSavedAmount(goalDeposits) };
  });

  res.json(goalsWithSaved);
};

const getOneGoal = async (req, res) => {
  const { id } = req.params;

  const goal = await Goal.findOne({ _id: id, userId: req.user.id });

  if (!goal) return goalNotFound(res);

  const deposits = await Deposit.find({ goalId: id });

  res.json({ ...goal.toObject(), savedAmount: getSavedAmount(deposits) });
};

const createGoals = async (req, res) => {
  const { name, targetAmount, deadline } = req.body;

  if (!name || !name.trim() || !targetAmount)
    return res
      .status(400)
      .json({ message: "Please fill all required inputs!" });

  if (targetAmount < 1)
    return res
      .status(400)
      .json({ message: "Target amount must be at least 1!" });

  const newGoal = await Goal.create({
    name,
    targetAmount,
    deadline,
    userId: req.user.id,
  });

  res.status(201).json({ newGoal, message: "Goal created!" });
};

const updateGoal = async (req, res) => {
  const { name, targetAmount, deadline } = req.body;
  const { id } = req.params;

  if (!name || !name.trim() || !targetAmount)
    return res
      .status(400)
      .json({ message: "Please fill all required inputs!" });

  if (targetAmount < 1)
    return res
      .status(400)
      .json({ message: "Target amount must be at least 1!" });

  const goal = await Goal.findOneAndUpdate(
    { _id: id, userId: req.user.id },
    { name, targetAmount, deadline },
    { returnDocument: "after", runValidators: true },
  );

  if (!goal) return goalNotFound(res);

  res.json({ goal, message: "Goal updated!" });
};

const deleteGoal = async (req, res) => {
  const { id } = req.params;

  const goal = await Goal.findOneAndDelete({ _id: id, userId: req.user.id });

  if (!goal) return goalNotFound(res);

  await Deposit.deleteMany({ goalId: id });

  res.json({ message: "Goal deleted!" });
};

export { getGoals, getOneGoal, createGoals, updateGoal, deleteGoal };
