import express from 'express';
import prisma from '../lib/prisma.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const [tests, results] = await Promise.all([
      prisma.test.findMany({ orderBy: { createdAt: 'asc' } }),
      prisma.testResult.findMany({
        where: { userId: req.user.id },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    const lastByTest = {};
    for (const r of results) {
      if (!lastByTest[r.testId]) lastByTest[r.testId] = r;
    }

    const data = tests.map((t) => {
      const questions = t.questions;
      const last = lastByTest[t.id];
      return {
        _id: t.id,
        id: t.id,
        title: t.title,
        description: t.description,
        category: t.category,
        timeLimit: t.timeLimit,
        passingScore: t.passingScore,
        questionCount: Array.isArray(questions) ? questions.length : 0,
        lastResult: last
          ? { score: last.score, total: last.total, passed: last.passed, date: last.createdAt }
          : null,
      };
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const test = await prisma.test.findUnique({ where: { id: req.params.id } });
    if (!test) return res.status(404).json({ message: 'Test introuvable' });

    const questions = test.questions;
    res.json({
      _id: test.id,
      id: test.id,
      title: test.title,
      description: test.description,
      category: test.category,
      timeLimit: test.timeLimit,
      passingScore: test.passingScore,
      questions: (Array.isArray(questions) ? questions : []).map((q, i) => ({
        _id: i,
        question: q.question,
        options: q.options,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/submit', protect, async (req, res) => {
  try {
    const test = await prisma.test.findUnique({ where: { id: req.params.id } });
    if (!test) return res.status(404).json({ message: 'Test introuvable' });

    const questions = test.questions;
    if (!Array.isArray(questions)) {
      return res.status(500).json({ message: 'Test mal configuré' });
    }

    const { answers } = req.body;
    if (!Array.isArray(answers) || answers.length !== questions.length) {
      return res.status(400).json({ message: 'Réponses incomplètes' });
    }

    let score = 0;
    const results = questions.map((q, i) => {
      const correct = answers[i] === q.correctIndex;
      if (correct) score++;
      return {
        question: q.question,
        options: q.options,
        userAnswer: answers[i],
        correctIndex: q.correctIndex,
        correct,
        explanation: q.explanation || '',
      };
    });

    const passed = score >= test.passingScore;

    await prisma.testResult.create({
      data: {
        userId: req.user.id,
        testId: test.id,
        score,
        total: questions.length,
        passed,
      },
    });

    res.json({
      score,
      total: questions.length,
      passingScore: test.passingScore,
      passed,
      results,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
