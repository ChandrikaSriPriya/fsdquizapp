import express from "express";
import { getAllQuizzes, getQuizById, addQuiz, saveResult } from "../controllers/quizController.js";
const router = express.Router();

router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);
router.post("/", addQuiz);
router.post("/result", saveResult);

export default router;
