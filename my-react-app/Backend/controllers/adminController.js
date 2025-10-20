import Result from "../models/resultModel.js";

export const getAllUserPerformance = async (req, res) => {
  try {
    const results = await Result.find()
      .populate("userId", "name email")
      .populate("quizId", "courseName");
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
