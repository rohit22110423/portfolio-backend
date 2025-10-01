import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

const projects = [
  {
    title: "Financial Sentiment Analysis",
    description: "NLP system analyzing financial news sentiment.",
    longDescription: "This project uses NLP to analyze financial news and predict sentiment (positive, neutral, negative). Trained on labeled datasets and served via Flask API.",
    tech: ["Python", "NLTK", "Scikit-learn", "Pandas", "Flask"],
    githubLink: "https://github.com/rohit22110423/financial-sentiment-analysis",
    liveLink: ""
  },
  {
    title: "AI Text Summarizer",
    description: "Summarizes long documents using NLP.",
    longDescription: "Users can paste text or upload PDFs; backend generates concise summaries. Built with MERN stack and NLP extractive models.",
    tech: ["MongoDB", "Express", "React", "Node.js", "NLP"],
    githubLink: "https://github.com/rohit22110423/ai-text-summarizer",
    liveLink: "https://ai-text-summarizer.vercel.app"
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

    const count = await Project.countDocuments();
    if (count === 0) {
      await Project.insertMany(projects);
      console.log("Database seeded with default projects!");
    } else {
      console.log("Projects already exist, skipping seed.");
    }

    mongoose.connection.close();
  } catch (err) {
    console.error("Error seeding database:", err);
    mongoose.connection.close();
  }
};

seedDatabase();
