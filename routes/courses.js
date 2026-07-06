import express from 'express';
import prisma from '../lib/prisma.js';
import { serializeCourse } from '../lib/serialize.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const [courses, completions] = await Promise.all([
      prisma.course.findMany({ orderBy: { order: 'asc' } }),
      prisma.courseCompletion.findMany({
        where: { userId: req.user.id },
        select: { courseId: true },
      }),
    ]);

    const completedIds = new Set(completions.map((c) => c.courseId));
    res.json(courses.map((c) => serializeCourse(c, completedIds.has(c.id))));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const course = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!course) return res.status(404).json({ message: 'Cours introuvable' });

    const completion = await prisma.courseCompletion.findUnique({
      where: { userId_courseId: { userId: req.user.id, courseId: course.id } },
    });

    res.json(serializeCourse(course, Boolean(completion)));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/:id/complete', protect, async (req, res) => {
  try {
    const course = await prisma.course.findUnique({ where: { id: req.params.id } });
    if (!course) return res.status(404).json({ message: 'Cours introuvable' });

    await prisma.courseCompletion.upsert({
      where: { userId_courseId: { userId: req.user.id, courseId: course.id } },
      create: { userId: req.user.id, courseId: course.id },
      update: {},
    });

    res.json({ message: 'Cours terminé', completed: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
