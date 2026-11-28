import express from "express";
import cors from "cors";
import "dotenv/config";
import mongoose from "mongoose";
import dns from "dns";

import issueRoutes from "./routes/issues.js";
import orderRoutes from "./routes/orders.js";
import subscriptionRoutes from "./routes/subscriptions.js";
import contactRoutes from "./routes/contact.js";
import cartRoutes from "./routes/cart.js";
import checkoutRoutes from "./routes/checkout.js";
import userRoutes from "./routes/user.js";
import uploadRoute from "./routes/upload.js";
import stripeWebhookRouter from "./routes/stripeWebhook.js";
import paypalRoutes from "./routes/paypal.js";

// Fix DNS (évite bugs Mongo / Stripe sur Windows)
dns.setDefaultResultOrder("ipv4first");

const app = express();

// --------------------
// DEBUG DES REQUÊTES
// --------------------
app.use((req, res, next) => {
  console.log("➡️ REQUEST :", req.method, req.originalUrl);
  next();
});

// --------------------
// CORS (IMPORTANT)
// --------------------
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "https://atlasiakids.fr",
      "https://atlasiakids.fr",
      "https://atlasiakids.com",
      "https://atlasiakids.com",
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

// --------------------
// STRIPE WEBHOOK (RAW BODY)
// ⚠️ DOIT ÊTRE AVANT express.json()
// --------------------
app.use(
  "/api/stripe",
  express.raw({ type: "application/json" }),
  stripeWebhookRouter
);

// --------------------
// JSON BODY PARSER
// --------------------
app.use(express.json());

// --------------------
// ROUTES
// --------------------
app.get("/", (_req, res) => {
  res.send("Atlasia Kids API OK 🚀");
});

app.use("/api/issues", issueRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/subscriptions", subscriptionRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/checkout", checkoutRoutes);
app.use("/api/paypal", paypalRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/upload", uploadRoute);

// --------------------
// UPLOAD TEST
// --------------------
app.get("/test-upload", (req, res) => {
  res.send("UPLOAD OK");
});

// --------------------
// ERROR HANDLER
// --------------------
app.use((err, _req, res, _next) => {
  console.error("❌ SERVER ERROR:", err);
  res.status(err.status || 500).json({
    message: err.message || "Erreur serveur",
  });
});

// --------------------
// START SERVER
// --------------------
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ MongoDB connecté");
    app.listen(PORT, () =>
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB erreur:", err.message);
    process.exit(1);
  });

// ✅ SUNUCUYU UYANIK TUTMA MEKANİZMASI (AVRUPA SAATİYLE 02:00 - 07:00 UYKU MODU)
setInterval(async () => {
  try {
    // Orta Avrupa saatine (Fransa/Almanya vb.) göre mevcut saati al (0 - 23 arası)
    const euHour = new Date().toLocaleString("en-US", {
      timeZone: "Europe/Paris",
      hour: "numeric",
      hour12: false,
    });
    const hour = parseInt(euHour, 10);

    // Avrupa saatiyle gece 02:00 ile sabah 07:00 arasındaysa ping atma (sunucu uyusun)
    if (hour >= 2 && hour < 7) {
      console.log("💤 Gece uykusu saati (02:00 - 07:00 CET). Ping atlanıyor...");
      return;
    }

    // Dergileri listeleyen gerçek API rotasını pingleterek MongoDB ve Render'ı canlı tutuyoruz
    const GERCEK_API_ROTASI = "https://atlasiakids-backend.onrender.com";

    const response = await fetch(GERCEK_API_ROTASI);
    if (response.ok) {
      console.log("⏰ Dergi API'si başarıyla pinglendi. MongoDB ve Render %100 uyanık tutuluyor.");
    }
  } catch (err) {
    console.error("⏰ Ping Hatası:", err.message);
  }
}, 1000 * 60 * 14); // Her 14 dakikada bir kontrol eder
