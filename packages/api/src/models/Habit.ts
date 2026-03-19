import mongoose from 'mongoose';

const HabitSchema = new mongoose.Schema({
  date: { type: Date, required: true, unique: true },
  habits: { type: Array, required: true },
  grade: { type: Number, required: true }
});

export default mongoose.model('Habit', HabitSchema);