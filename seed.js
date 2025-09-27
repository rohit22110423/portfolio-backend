import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Project from './models/Project.js';

dotenv.config();

const sampleProjects = [
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio website built with MERN stack.',
    link: 'https://example.com/portfolio'
  },
  {
    title: 'E-commerce App',
    description: 'Full-stack e-commerce application with payment integration.',
    link: 'https://example.com/ecommerce'
  },
  {
    title: 'Task Manager',
    description: 'A simple task management app using React and Node.js.',
    link: 'https://example.com/tasks'
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    await Project.deleteMany(); // Clear existing
    await Project.insertMany(sampleProjects);
    console.log('Sample projects added');

    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
};

seedDB();
