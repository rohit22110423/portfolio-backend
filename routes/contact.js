import express from 'express';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    // In a real app, send email via nodemailer or similar
    // For now, just log the message
    console.log('Contact form submission:', { name, email, message });
    
    res.json({ message: 'Message sent successfully!' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
