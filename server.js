const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/users", (req, res) => {
  const db = JSON.parse(fs.readFileSync("database.json", "utf8"));
  res.json(db.users);
});

app.get("/api/posts", (req, res) => {
  const db = JSON.parse(fs.readFileSync("database.json", "utf8"));
  res.json(db.posts);
});

app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const db = JSON.parse(fs.readFileSync("database.json", "utf8"));
  const user = db.users.find(u => u.username === username && u.password === password);
  if (user) res.json({ success: true, user });
  else res.json({ success: false, message: "Wrong username or password!" });
});

app.post("/api/posts", (req, res) => {
  const db = JSON.parse(fs.readFileSync("database.json", "utf8"));
  const newPost = { id: Date.now(), ...req.body, likes: 0 };
  db.posts.unshift(newPost);
  fs.writeFileSync("database.json", JSON.stringify(db, null, 2));
  res.json({ success: true, post: newPost });
});

app.listen(PORT, () => {
  console.log(`ConnectHub running at http://localhost:${PORT}`);
});