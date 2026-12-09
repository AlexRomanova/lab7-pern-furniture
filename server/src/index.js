import express from "express";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ message: "Сервер лабораторной «Мебель» работает" });
});

app.listen(port, () => {
  console.log(`API запущено на http://localhost:${port}`);
});
