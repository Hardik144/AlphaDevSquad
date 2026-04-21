const express = require('express');
const router = express.Router();
const Member = require('../models/Member');
const upload = require('../middleware/upload');

// POST /api/members — Add a new team member (with optional image)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, role, email, phone, regNumber, bio, github, linkedin } = req.body;

    const memberData = {
      name,
      role,
      email,
      phone,
      regNumber,
      bio,
      github,
      linkedin,
      image: req.file ? req.file.filename : null,
    };

    const member = new Member(memberData);
    await member.save();

    res.status(201).json({
      success: true,
      message: 'Member added successfully',
      data: member,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: errors.join(', ') });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/members — Get all team members
router.get('/', async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json({ success: true, count: members.length, data: members });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/members/:id — Get a single member by ID
router.get('/:id', async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    res.json({ success: true, data: member });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid member ID' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/members/:id — Delete a member
router.delete('/:id', async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) {
      return res.status(404).json({ success: false, message: 'Member not found' });
    }
    res.json({ success: true, message: 'Member deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
