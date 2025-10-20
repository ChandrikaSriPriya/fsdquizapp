import express from "express";
import { getAllUserPerformance } from "../controllers/adminController.js";
const router = express.Router();

router.get("/performance", getAllUserPerformance);

export default router;
