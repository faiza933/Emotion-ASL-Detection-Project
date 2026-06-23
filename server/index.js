import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import authRouter from './routes/authRoutes.js';
import aslRouter from './routes/aslRoutes.js';

dotenv.config();

const app = express();

// Allow GET, POST, PUT, DELETE from any origin (for now)
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
}));

app.use(express.json());

app.use('/auth', authRouter);
app.use('/api', aslRouter);

app.get('/', (req, res) => {
  res.send('Server is running'); // send a response to avoid hanging
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});