import express from "express";
import 'dotenv/config'
import askGemini from "./questionsToAi/post.js";
const router = express.Router();

// const routes = () => {
  router.post("/api/ask", askGemini);
// };

export default router;
