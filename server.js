import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- THIS IS THE FIX ---
// We are telling the server to only allow requests from your live frontend.
// **IMPORTANT**: Replace the URL with your actual Vercel frontend URL.
const corsOptions = {
  origin: 'https://portfolio-frontend-91eun5vjp-rohits-projects-005daf34.vercel.app/', 
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
// --------------------

app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB Connected...'))
.catch(err => console.error(err));

// Use API routes
app.use('/api', apiRoutes);

// Start the server
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));