const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const projectRoutes = require("./routes/projectRoutes");
const path = require("path");

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/projects", projectRoutes);

// Serve frontend in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "frontend", "build")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "build", "index.html"));
  });
} else {
  // Home Route
  app.get("/", (req, res) => {
    res.send("API Running");
  });
}


const startServer = async () => {
  const PORT = process.env.PORT || 5000;
  try {
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 4000 });
    console.log("MongoDB Connected Successfully to Atlas!");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.log("Atlas connection failed. Starting Local Database Fallback...");
    try {
      const { MongoMemoryServer } = require("mongodb-memory-server");
      const mongoServer = await MongoMemoryServer.create();
      await mongoose.connect(mongoServer.getUri());
      console.log("Local Database Connected Successfully! You can now use the app.");
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (fallbackError) {
      console.log("Local database fallback also failed:", fallbackError);
    }
  }
};

startServer();