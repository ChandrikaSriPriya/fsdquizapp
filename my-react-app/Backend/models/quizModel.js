import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswer: { type: String, required: true },
});

const quizSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  questions: [questionSchema],
});

export default mongoose.model("Quiz", quizSchema);
