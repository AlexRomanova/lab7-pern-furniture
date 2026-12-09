import { useState } from "react";
import axios from "axios";

const apiUrl = "http://localhost:3000/api/health";

export default function App() {
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function checkServer() {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await axios.get(apiUrl);
      setMessage(response.data.message);
    } catch {
      setMessage("Не удалось подключиться к API. Проверь запуск сервера.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main>
      <h1>Мебель</h1>
      <p>Учёт продаж офисной мебели по договорам</p>

      <button type="button" onClick={checkServer} disabled={isLoading}>
        {isLoading ? "Проверяем…" : "Проверить API"}
      </button>

      <p role="status">{message}</p>
    </main>
  );
}
