import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import credentialRoutes from "./routes/credentialRoutes.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.join(__dirname, "..", "frontend");
const port = Number(process.env.PORT || 3000);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(frontendPath));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "password-manager" });
});

app.use("/credentials", credentialRoutes);

app.get("*", (_req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    message: "Something went wrong while processing your request."
  });
});

app.listen(port, () => {
  console.log(`Password Manager listening on http://localhost:${port}`);
});
