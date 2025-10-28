
import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(cors(corsOptions));
app.use(express.json());

const users = [];

app.get("/api/test", (req, res) => {
  res.json({ message: "API is working!" });
});

app.get("/api/basic/get_all_programs", (req, res) => {
  res.json([
    { id: 1, program_name: "CSE" },
    { id: 2, program_name: "BBA" },
    { id: 3, program_name: "EEE" },
  ]);
});

app.post("/api/auth/student_register", (req, res) => {
  const { name, email, password, program, session } = req.body;
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const newUser = { name, email, password, program, session };
  users.push(newUser);

  console.log("✅ Registered user:", newUser);
  res.json({ message: "Registered successfully!", user: newUser });
});

app.post("/api/auth/student_login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  console.log("✅ Logged in user:", user);
  res.json({
    message: "Login successful",
    token: "demo-token",
    user,
  });
});

app.get("/api/auth/get_auth", (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token || users.length === 0) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  res.json(users[0]);
});

// For your DashboardPage all_users request:
app.get("/api/auth/all_users", (req, res) => {
  res.json(users);
});

const PORT = 8016;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
