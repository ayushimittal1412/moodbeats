// // // // server.js
// // // const express = require("express");
// // // const fs = require("fs");
// // // const path = require("path");
// // // const cors = require("cors");

// // // const app = express();
// // // const PORT = 5000;
// // // const DATA_FILE = path.join(__dirname, "moods.json");

// // // app.use(cors());
// // // app.use(express.json());
// // // app.use(express.static(__dirname));

// // // // ✅ Ensure moods.json exists
// // // if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8");

// // // // ✅ Get all moods
// // // app.get("/moods", (req, res) => {
// // //   const data = fs.readFileSync(DATA_FILE, "utf8");
// // //   const moods = JSON.parse(data || "[]");
// // //   res.json(moods);
// // // });

// // // // ✅ Save new mood
// // // app.post("/moods", (req, res) => {
// // //   const { mood } = req.body;
// // //   if (!mood) return res.status(400).json({ error: "Mood is required" });

// // //   const data = fs.readFileSync(DATA_FILE, "utf8");
// // //   const moods = JSON.parse(data || "[]");
// // //   moods.push({ mood, time: new Date().toISOString() });

// // //   fs.writeFileSync(DATA_FILE, JSON.stringify(moods, null, 2), "utf8");
// // //   res.json({ success: true });
// // // });

// // // // ✅ Serve frontend
// // // app.get("/", (req, res) => {
// // //   res.sendFile(path.join(__dirname, "index.html"));
// // // });

// // // app.listen(PORT, () => {
// // //   console.log(`🚀 Server running at http://127.0.0.1:${PORT}`);
// // // });
// // // server.js
// // const express = require("express");
// // const fs = require("fs");
// // const path = require("path");
// // const cors = require("cors");

// // const app = express();
// // const PORT = 5000;
// // const DATA_FILE = path.join(__dirname, "moods.json");

// // app.use(cors());
// // app.use(express.json());
// // app.use(express.static(__dirname));

// // // ✅ Ensure moods.json exists
// // if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8");

// // // ✅ Get all moods
// // app.get("/moods", (req, res) => {
// //   const data = fs.readFileSync(DATA_FILE, "utf8");
// //   const moods = JSON.parse(data || "[]");
// //   res.json(moods);
// // });

// // // ✅ Save new mood
// // app.post("/moods", (req, res) => {
// //   const { mood } = req.body;
// //   if (!mood) return res.status(400).json({ error: "Mood is required" });

// //   const data = fs.readFileSync(DATA_FILE, "utf8");
// //   const moods = JSON.parse(data || "[]");
// //   moods.push({ mood, time: new Date().toISOString() });

// //   fs.writeFileSync(DATA_FILE, JSON.stringify(moods, null, 2), "utf8");
// //   res.json({ success: true });
// // });

// // // ✅ Serve frontend
// // app.get("/", (req, res) => {
// //   res.sendFile(path.join(__dirname, "index.html"));
// // });

// // app.listen(PORT, () => {
// //   console.log(`🚀 Server running at http://127.0.0.1:${PORT}`);
// // });








// const express = require("express");
// const fs = require("fs");
// const path = require("path");
// const cors = require("cors");

// const app = express();
// const PORT = 5000;
// const DATA_FILE = path.join(__dirname, "moods.json");

// // ✅ Enable CORS for all origins (fixes Live Server issue)
// app.use(cors({ origin: "*" }));

// app.use(express.json());
// app.use(express.static(__dirname));

// // ✅ Ensure moods.json exists
// if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8");

// // ✅ Get all moods
// app.get("/moods", (req, res) => {
//   const data = fs.readFileSync(DATA_FILE, "utf8");
//   const moods = JSON.parse(data || "[]");
//   res.json(moods);
// });

// // ✅ Save new mood
// app.post("/moods", (req, res) => {
//   const { mood } = req.body;
//   if (!mood) return res.status(400).json({ error: "Mood is required" });

//   const data = fs.readFileSync(DATA_FILE, "utf8");
//   const moods = JSON.parse(data || "[]");
//   moods.push({ mood, time: new Date().toISOString() });

//   fs.writeFileSync(DATA_FILE, JSON.stringify(moods, null, 2), "utf8");
//   res.json({ success: true });
// });

// // ✅ Serve frontend
// app.get("/", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });

// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://127.0.0.1:${PORT}`);
// });








// server.js
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, "moods.json");

// CORS for anything (Live Server runs on 127.0.0.1 with random port)
app.use(cors({ origin: true, credentials: false }));

// Basic hardening so preflight always succeeds
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  res.header("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});

app.use(express.json());
app.use(express.static(__dirname)); // optional; allows opening index.html from here too

// Ensure data file exists
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]", "utf8");

// Get all moods
app.get("/moods", (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8") || "[]";
    res.json(JSON.parse(data));
  } catch {
    res.json([]);
  }
});

// Save new mood
app.post("/moods", (req, res) => {
  const { mood } = req.body || {};
  if (!mood) return res.status(400).json({ error: "Mood is required" });

  const data = fs.readFileSync(DATA_FILE, "utf8") || "[]";
  const moods = JSON.parse(data);
  moods.push({ mood, time: new Date().toISOString() });
  fs.writeFileSync(DATA_FILE, JSON.stringify(moods, null, 2), "utf8");
  res.json({ success: true });
});

// Optional: serve index if you visit http://127.0.0.1:5000/
app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () =>
  console.log(`🚀 Server running at http://127.0.0.1:${PORT}`)
);
