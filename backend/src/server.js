
import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/database.js";

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET ortam değişkeni tanımlanmamış.");
    }

    await connectDB();
    app.listen(PORT, () => {
      console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
    });
  } catch (error) {
    console.error("Sunucu başlatılamadı, MongoDB bağlantısı başarısız:", error.message);
    process.exit(1);
  }
}

startServer();
