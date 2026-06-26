import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import projectRoutes from './routes/projects.js';
import contactRoutes from './routes/contact.js';
import skillRoutes from './routes/skills.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
console.log(process.env.CLIENT_URL, "http://localhost:5173");

app.use(cors({
  origin : [process.env.CLIENT_URL, "http://localhost:5173"],
  credentials: true,
}));
app.use(express.json());

app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/skills', skillRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', message: 'Classical Portfolio API is running' });
});

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.warn('MongoDB connection failed — API will use fallback data on client.');
    console.warn(err.message);
  }
};

connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
