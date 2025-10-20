import Quiz from "../models/quizModel.js";
import Result from "../models/resultModel.js";

// 🟢 Get single quiz by ID
export const getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟢 Get all quizzes
export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find();
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🟡 Add a new quiz (Admin only)
export const addQuiz = async (req, res) => {
  try {
    const { courseName, questions } = req.body;
    const quiz = await Quiz.create({ courseName, questions });
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔵 Save user result after attempting quiz
export const saveResult = async (req, res) => {
  try {
    const { userId, quizId, score } = req.body;
    const result = await Result.create({ userId, quizId, score });
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
