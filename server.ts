import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Mock Database
const tasks = [
  { id: 1, title: "Design the landing page", status: "In Progress", priority: "High" },
  { id: 2, title: "Implement Express backend", status: "Review", priority: "Medium" },
  { id: 3, title: "Add EJS templates", status: "Done", priority: "Low" },
];

// Routes
app.get("/", (req, res) => {
  res.render("index", { 
    title: "Project Pulse",
    tasks: tasks
  });
});

app.post("/api/tasks", (req, res) => {
  const { title, priority } = req.body;
  const newTask = {
    id: tasks.length + 1,
    title,
    status: "To Do",
    priority: priority || "Medium"
  };
  tasks.push(newTask);
  res.redirect("/");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
