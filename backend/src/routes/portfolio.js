import express from 'express';
import Profile from '../models/Profile.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import SkillGroup from '../models/SkillGroup.js';
import Message from '../models/Message.js';

const router = express.Router();

// Single fast endpoint to hydrate the entire portfolio
router.get('/portfolio', async (_req, res) => {
  try {
    const [profile, experiences, projects, skillGroups] = await Promise.all([
      Profile.findOne().lean(),
      Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
      Project.find().sort({ order: 1, createdAt: -1 }).lean(),
      SkillGroup.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    return res.json({
      profile,
      experiences,
      projects,
      skillGroups,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Public contact form submission
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const saved = await Message.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    return res.status(201).json({ ok: true, id: saved._id });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
