import "dotenv/config";
import express from "express";

export default function buildServer() {
  const app = express();

  app.use(express.json());
  app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Green"
    })
  })
 return app
}
