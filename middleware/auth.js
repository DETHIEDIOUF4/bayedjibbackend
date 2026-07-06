import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';

export const protect = async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Non autorisé' });
  }

  try {
    const token = header.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user || !user.active) {
      return res.status(401).json({ message: 'Utilisateur introuvable ou désactivé' });
    }
    req.user = user;
    next();
  } catch {
    res.status(401).json({ message: 'Token invalide' });
  }
};

export const admin = (req, res, next) => {
  if (req.user?.role !== 'ADMIN') {
    return res.status(403).json({ message: 'Accès admin requis' });
  }
  next();
};
