import express from 'express';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { comparePassword } from '../lib/password.js';
import { serializeUser } from '../lib/serialize.js';
import { normalizePhone } from '../lib/phone.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

router.post('/register', (_req, res) => {
  res.status(403).json({
    message: 'Inscription désactivée. Contactez l\'auto-école pour obtenir un compte.',
  });
});

router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    if (!phone || !password) {
      return res.status(400).json({ message: 'Téléphone et mot de passe requis' });
    }
    const user = await prisma.user.findUnique({ where: { phone: normalizePhone(phone) } });
    if (!user || !user.active || !(await comparePassword(password, user.password))) {
      return res.status(401).json({ message: 'Téléphone ou mot de passe incorrect' });
    }

    res.json({
      token: signToken(user.id),
      user: serializeUser(user),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/me', protect, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        completedCourses: {
          include: { course: { select: { id: true, title: true, category: true } } },
        },
        testResults: {
          include: { test: { select: { id: true, title: true, category: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    res.json({
      ...serializeUser(user),
      completedCourses: user.completedCourses.map((c) => ({
        ...c.course,
        _id: c.course.id,
        completedAt: c.completedAt,
      })),
      testResults: user.testResults.map((r) => ({
        score: r.score,
        total: r.total,
        passed: r.passed,
        date: r.createdAt,
        test: { ...r.test, _id: r.test.id },
      })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
