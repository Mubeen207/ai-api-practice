import express from "express";
import askGemini from "./questionsToAi/post.js";
const router = express.Router();

const routes = () => {
  router.get("/api/ask", askGemini);
};

export default routes;
