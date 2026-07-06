import express from 'express';
import prisma from '../lib/prisma.js';
import { hashPassword } from '../lib/password.js';
import { serializeUser } from '../lib/serialize.js';
import { normalizePhone, isValidPhone } from '../lib/phone.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect, admin);

async function studentProgress(userId) {
  const [courseCount, completions, testResults, passedTests] = await Promise.all([
    prisma.course.count(),
    prisma.courseCompletion.count({ where: { userId } }),
    prisma.testResult.count({ where: { userId } }),
    prisma.testResult.count({ where: { userId, passed: true } }),
  ]);

  const courseProgress = courseCount ? Math.round((completions / courseCount) * 100) : 0;

  return { courseCount, completions, courseProgress, testResults, passedTests };
}

router.get('/stats', async (_req, res) => {
  try {
    const [students, admins, courses, tests, totalResults] = await Promise.all([
      prisma.user.count({ where: { role: 'STUDENT', active: true } }),
      prisma.user.count({ where: { role: 'ADMIN', active: true } }),
      prisma.course.count(),
      prisma.test.count(),
      prisma.testResult.count(),
    ]);

    const recentStudents = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      orderBy: { createdAt: 'desc' },
      take: 5,
      select: { id: true, name: true, phone: true, email: true, createdAt: true, active: true },
    });

    res.json({
      students,
      admins,
      courses,
      tests,
      totalResults,
      recentStudents: recentStudents.map((s) => ({ ...s, _id: s.id })),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/students', async (_req, res) => {
  try {
    const students = await prisma.user.findMany({
      where: { role: 'STUDENT' },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        active: true,
        createdAt: true,
      },
    });

    const data = await Promise.all(
      students.map(async (s) => {
        const progress = await studentProgress(s.id);
        return { ...s, _id: s.id, ...progress };
      })
    );

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/students/:id', async (req, res) => {
  try {
    const student = await prisma.user.findFirst({
      where: { id: req.params.id, role: 'STUDENT' },
      include: {
        completedCourses: {
          include: { course: { select: { id: true, title: true, category: true, order: true } } },
          orderBy: { completedAt: 'desc' },
        },
        testResults: {
          include: { test: { select: { id: true, title: true, category: true } } },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!student) return res.status(404).json({ message: 'Élève introuvable' });

    const progress = await studentProgress(student.id);
    const courses = await prisma.course.findMany({ orderBy: { order: 'asc' }, select: { id: true, title: true, order: true } });
    const completedIds = new Set(student.completedCourses.map((c) => c.courseId));

    res.json({
      ...serializeUser(student),
      phone: student.phone,
      progress,
      courses: courses.map((c) => ({
        ...c,
        _id: c.id,
        completed: completedIds.has(c.id),
      })),
      completedCourses: student.completedCourses.map((c) => ({
        ...c.course,
        _id: c.course.id,
        completedAt: c.completedAt,
      })),
      testResults: student.testResults.map((r) => ({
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

async function createUser(req, res, role) {
  const { name, email, password, phone } = req.body;
  if (!name || !phone || !password) {
    return res.status(400).json({ message: 'Nom, téléphone et mot de passe requis' });
  }
  if (!isValidPhone(phone)) {
    return res.status(400).json({ message: 'Numéro de téléphone invalide' });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: 'Mot de passe minimum 6 caractères' });
  }

  const normalizedPhone = normalizePhone(phone);
  const phoneExists = await prisma.user.findUnique({ where: { phone: normalizedPhone } });
  if (phoneExists) return res.status(400).json({ message: 'Téléphone déjà utilisé' });

  const normalizedEmail = email ? email.toLowerCase().trim() : null;
  if (normalizedEmail) {
    const emailExists = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (emailExists) return res.status(400).json({ message: 'Email déjà utilisé' });
  }

  const user = await prisma.user.create({
    data: {
      name,
      phone: normalizedPhone,
      email: normalizedEmail,
      password: await hashPassword(password),
      role,
    },
  });

  res.status(201).json(serializeUser(user));
}

router.post('/students', async (req, res) => {
  try {
    await createUser(req, res, 'STUDENT');
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/admins', async (req, res) => {
  try {
    await createUser(req, res, 'ADMIN');
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/users/:id', async (req, res) => {
  try {
    const { name, phone, email, active, password } = req.body;
    const target = await prisma.user.findUnique({ where: { id: req.params.id } });
    if (!target) return res.status(404).json({ message: 'Utilisateur introuvable' });

    if (target.id === req.user.id && active === false) {
      return res.status(400).json({ message: 'Vous ne pouvez pas désactiver votre propre compte' });
    }

    const data = {};
    if (name !== undefined) data.name = name;
    if (active !== undefined) data.active = active;
    if (password) data.password = await hashPassword(password);

    if (phone !== undefined) {
      if (!isValidPhone(phone)) {
        return res.status(400).json({ message: 'Numéro de téléphone invalide' });
      }
      const normalizedPhone = normalizePhone(phone);
      const clash = await prisma.user.findUnique({ where: { phone: normalizedPhone } });
      if (clash && clash.id !== target.id) {
        return res.status(400).json({ message: 'Téléphone déjà utilisé' });
      }
      data.phone = normalizedPhone;
    }

    if (email !== undefined) {
      const normalizedEmail = email ? email.toLowerCase().trim() : null;
      if (normalizedEmail) {
        const clash = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (clash && clash.id !== target.id) {
          return res.status(400).json({ message: 'Email déjà utilisé' });
        }
      }
      data.email = normalizedEmail;
    }

    const user = await prisma.user.update({ where: { id: req.params.id }, data });
    res.json(serializeUser(user));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/admins', async (_req, res) => {
  try {
    const admins = await prisma.user.findMany({
      where: { role: 'ADMIN' },
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true, phone: true, active: true, createdAt: true },
    });
    res.json(admins.map((a) => ({ ...a, _id: a.id })));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
