import { closeDb, getDb } from "@/db/client";
import { seedDatabase } from "@/db/seed-runner";

const db = getDb();
seedDatabase(db, { refreshYouTube: true });

const counts = {
  categories: (db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }).c,
  learningPaths: (db.prepare("SELECT COUNT(*) as c FROM learning_paths").get() as { c: number }).c,
  courses: (db.prepare("SELECT COUNT(*) as c FROM courses").get() as { c: number }).c,
  modules: (db.prepare("SELECT COUNT(*) as c FROM modules").get() as { c: number }).c,
  lessons: (db.prepare("SELECT COUNT(*) as c FROM lessons").get() as { c: number }).c,
  sources: (db.prepare("SELECT COUNT(*) as c FROM source_references").get() as { c: number }).c,
  quizzes: (db.prepare("SELECT COUNT(*) as c FROM quizzes").get() as { c: number }).c,
  projects: (db.prepare("SELECT COUNT(*) as c FROM projects").get() as { c: number }).c,
  users: (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c,
};

console.log("StackCraft LMS database seeded successfully:", counts);
closeDb();
