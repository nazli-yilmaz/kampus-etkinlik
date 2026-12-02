import "dotenv/config";
import crypto from "node:crypto";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../config/database.js";
import Event from "../models/event-model.js";
import User from "../models/user-model.js";
import { events } from "../data/seed-events.js";

const ALLOWED_ENVS = ["development", "test"];
const ALLOWED_DB_NAMES = ["kampus", "kampus-dev", "kampus-test", "kampus_dev", "kampus_test"];

export async function runSeed() {
  try {
    const currentEnv = process.env.NODE_ENV;
    if (!currentEnv || !ALLOWED_ENVS.includes(currentEnv)) {
      throw new Error(
        `Güvenlik engeli: NODE_ENV açıkça 'development' veya 'test' olmalıdır (mevcut: '${currentEnv ?? "tanımsız"}'). Temizleme işlemi durduruldu.`
      );
    }

    console.log("MongoDB'ye bağlanılıyor...");
    await connectDB();

    const dbName = mongoose.connection.name;
    if (!dbName || !ALLOWED_DB_NAMES.includes(dbName)) {
      throw new Error(
        `Güvenlik engeli: Veritabanı adı ('${dbName ?? "bilinmiyor"}') izin verilen geliştirme/test veritabanları listesinde değil. Temizleme işlemi durduruldu.`
      );
    }

    console.log(`Ortam ve veritabanı doğrulandı (${currentEnv} / ${dbName}).`);
    console.log("Mevcut etkinlik ve kullanıcı koleksiyonları temizleniyor...");
    const deletedEvents = await Event.deleteMany({});
    const deletedUsers = await User.deleteMany({});
    console.log(`Eski kayıtlar silindi (${deletedEvents.deletedCount} etkinlik, ${deletedUsers.deletedCount} kullanıcı).`);

    const seedPassword = crypto.randomBytes(16).toString("hex");
    const passwordHash = await bcrypt.hash(seedPassword, 10);

    const seedUser = await User.create({
      name: "Seed Kullanıcısı",
      email: "seed@kampus.edu.tr",
      passwordHash,
    });
    console.log(`Seed kullanıcısı oluşturuldu: ${seedUser.email}`);

    const eventsWithOwner = events.map((event) => ({
      ...event,
      owner: seedUser._id,
    }));

    const createdEvents = await Event.insertMany(eventsWithOwner);
    console.log(`Seed işlemi başarılı: Koleksiyona tam olarak ${createdEvents.length} adet etkinlik eklendi.`);
  } catch (error) {
    console.error("Seed işlemi durduruldu:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log("MongoDB bağlantısı kapatıldı.");
    }
  }
}

runSeed();
