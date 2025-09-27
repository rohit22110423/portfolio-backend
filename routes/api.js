import express from 'express';
import Project from '../models/Project.js';
import nodemailer from 'nodemailer';

const router = express.Router();

// @route   GET /api/projects
// @desc    Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   POST /api/contact
// @desc    Handle contact form and send email
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Create a transporter for sending email
  const transporter = nodemailer.createTransport({
    service: 'gmail', // Or another email service
    auth: {
      user: process.env.EMAIL_USER, // Your email from .env
      pass: process.env.EMAIL_PASS, // Your email app password from .env
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `Portfolio Contact from ${name}`,
    text: `You have a message from ${name} (${email}):\n\n${message}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Error sending email:", error);
      return res.status(500).json({ message: 'Failed to send message.' });
    }
    res.status(200).json({ message: 'Message sent successfully!' });
  });
});

export default router;