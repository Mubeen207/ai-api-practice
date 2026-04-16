import express from "express";
import router from "./routes/index.js";
import 'dotenv/config'
const app = express();

app.use(express.json());
app.get("/" , (req , res) => {
  res.status(200).send({message : "Server Is Running"})
})
app.use("/", router);
const PORT = process.env.POST || 3000;
app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});
