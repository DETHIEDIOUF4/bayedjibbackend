export function serializeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    _id: user.id,
    name: user.name,
    email: user.email,
    role: user.role.toLowerCase(),
    phone: user.phone,
    active: user.active,
    createdAt: user.createdAt,
  };
}

export function serializeCourse(course, completed = false) {
  return {
    ...course,
    _id: course.id,
    completed,
  };
}
