import express from "express";
import routes from "./routes/index.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();

app.use(express.json());

app.use("/api", routes);
const PORT = process.env.POST || 3000;
app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});
