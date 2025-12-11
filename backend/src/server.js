import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import router from "./routes/router.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}
// middleware
app.use(express.json());
app.use(rateLimiter);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("/*", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}

// app.use((req, res, next) => {
//   console.log("Hitted with new request");
//   console.log(`req method is ${req.method} & req url is ${req.url}`);
//   next();
// });

app.use("/api/notes", router);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server Started at ", PORT);
  });
});
