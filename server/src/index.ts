import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:4321'
}));

// GET /api/challenges
app.get('/api/challenges', async (req, res) => {
  try {
    const challenges = await prisma.challenge.findMany();
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener los retos' });
  }
});

// POST /api/submissions
app.post('/api/submissions', async (req, res) => {
  try {
    const { code, challengeId } = req.body;
    const submission = await prisma.submission.create({
      data: {
        code,
        challengeId,
        status: 'PENDING',
      },
    });
    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: 'Error al guardar la respuesta' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});