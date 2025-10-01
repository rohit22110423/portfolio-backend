import express from "express";
import Project from "../models/Project.js";

const router = express.Router();

// GET all projects
router.get("/projects", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Server error fetching projects" });
  }
});

// POST a new project
router.post("/projects", async (req, res) => {
  try {
    const { title, description, longDescription, tech, githubLink, liveLink } = req.body;

    if (!title || !description || !longDescription || !tech) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newProject = new Project({ title, description, longDescription, tech, githubLink, liveLink });
    const savedProject = await newProject.save();
    res.status(201).json(savedProject);
  } catch (err) {
    res.status(500).json({ message: "Error adding project", error: err });
  }
});

export default router;
