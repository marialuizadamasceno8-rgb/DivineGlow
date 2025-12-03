import app from "./app.js"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"

dotenv.config();
connectDB()

app.listen(8081, () => {
  console.log("Servidor rodando na porta 8081")
})
