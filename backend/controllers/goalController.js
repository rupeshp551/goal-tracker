import Goal from "../models/goalModel.js";
import User from "../models/userModel.js";

export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });

    return res.status(200).json(goals);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch goals",
      error: error.message,
    });
  }
};

export const setGoal = async (req, res) => {
  try {

    const { text, status, priority } = req.body;

    // Prevent empty tasks
    if (!text || text.trim() === "") {
      return res.status(400).json({
        message: "Task cannot be empty",
      });
    }

    // Prevent duplicate tasks (case-insensitive)
    const existingGoal = await Goal.findOne({
      user: req.user.id,

      text: {
        $regex: new RegExp(`^${text.trim()}$`, "i"),
      },
    });

    if (existingGoal) {
      return res.status(400).json({
        message: "Task already exists",
      });
    }

    const goal = await Goal.create({
      text: text.trim(),
      user: req.user.id,
      status: status || "pending",
      priority: priority || "low",
    });

    return res.status(201).json(goal);

  } catch (error) {

    return res.status(500).json({
      message: "Failed to create goal",
      error: error.message,
    });
  }
};

export const updateGoal = async (req, res) => {
  try {

    const { text, status, priority } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({
        message: "Task cannot be empty",
      });
    }

    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(400).json({
        message: "Goal not found",
      });
    }

    if (!req.user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "User not authorized",
      });
    }

    // Prevent duplicate task names during update
    const existingGoal = await Goal.findOne({
      user: req.user.id,

      text: {
        $regex: new RegExp(`^${text.trim()}$`, "i"),
      },

      _id: { $ne: req.params.id },
    });

    if (existingGoal) {
      return res.status(400).json({
        message: "Task already exists",
      });
    }

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,

      {
        text: text.trim(),
        status,
        priority,
      },

      { new: true },
    );

    return res.status(200).json(updatedGoal);

  } catch (error) {

    return res.status(500).json({
      message: "Failed to update goal",
      error: error.message,
    });
  }
};

export const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(400).json({
        message: "Goal not found",
      });
    }

    if (!req.user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({
        message: "User not authorized",
      });
    }

    await Goal.findByIdAndDelete(req.params.id);

    return res.status(200).json({ id: req.params.id });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete goal",
      error: error.message,
    });
  }
};
