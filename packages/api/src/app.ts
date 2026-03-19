
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import Habit from './models/Habit'; // Make sure you have this model

const app = express();
const PORT = 3001;

mongoose.connect(process.env.MONGODB_URI as string).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err);
});

app.use(express.json());

app.use(cors({
  origin: '*',
  credentials: true, // only if you use cookies/auth that need it
}));

app.get('/habits', async (req, res) => {
  try {
    const habits = await Habit.find({}, { date: 1, grade: 1, _id: 0 });
    res.json(habits);
  } catch (err) {
    res.status(500).send('Error fetching habits');
  }
});

app.post('/habits', async (req, res) => {
  const { habits } = req.body;
  console.log('Received habits:', habits);
  // Use only the date part (no time) for uniqueness
  const today = new Date();
  const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // Calculate grade: percentage of accomplished habits
  // habits should be an object: { habitName: true/false, ... }
  let grade = 0;
  if (habits && Array.isArray(habits)) {
    const total = habits.length;
    const accomplished = habits.filter(e => e.checked).length;
    grade = total > 0 ? Math.round((accomplished / total) * 100) : 0;
  }

  try {
    await Habit.findOneAndUpdate(
      { date }, // filter by current date (as Date)
      { habits, grade, date }, // update these fields, always set date
      { upsert: true, new: true } // create if not exists, return new doc
    );
    res.send('Habits saved/updated for today');
  } catch (err) {
    res.status(500).send('Error saving/updating habits');
  }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});