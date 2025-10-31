import express, { Application } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import goalRoutes from './routes/goal.routes';
import taskRoutes from './routes/task.routes';
import journalRoutes from './routes/journal.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || '';

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true}));
app.use(express.json());
app.use(express.urlencoded());

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error: ', err));

app.use('/api/goals', goalRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api/journals', journalRoutes)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
