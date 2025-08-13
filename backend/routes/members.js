const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { addDays, addMonths } = require('../utils/dateUtils');
const Member = require('../models/Member');
const { nextSno } = require('../utils/snoGenerator');

// Create member
router.post('/', async (req, res) => {
  const { name, joining_date, duration, contact_no, batch, payment_mode } = req.body;
  if (!name || !joining_date || !duration || !contact_no || !batch || !payment_mode) {
    return res.status(400).json({ message: 'Missing fields' });
  }
  try {
    const sno = await nextSno();
    const doc = await Member.create({
      sno,
      name,
      joining_date: new Date(joining_date),
      duration,
      contact_no,
      batch,
      payment_mode
    });
    res.json({ insertedId: doc.sno });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Protected - get all
router.get('/', auth, async (req, res) => {
  try {
    const rows = await Member.find({}).sort({ sno: -1 }).lean();
    const now = new Date();
    const mapped = rows.map(r => {
      let expiry = new Date(r.joining_date);
      const dur = r.duration;
      if (dur === '1 day') expiry = addDays(expiry, 1);
      else if (dur === '1 month') expiry = addMonths(expiry, 1);
      else if (dur === '3 months') expiry = addMonths(expiry, 3);
      else if (dur === '6 months') expiry = addMonths(expiry, 6);
      else if (dur === '1 year') expiry = addMonths(expiry, 12);
      const diff = Math.ceil((expiry - new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))) / (1000*60*60*24));
      return { ...r, days_left: diff <= 0 ? 'Expired' : diff };
    });
    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Protected - update
router.put('/:sno', auth, async (req, res) => {
  const sno = Number(req.params.sno);
  if (!Number.isInteger(sno)) {
    return res.status(400).json({ message: 'Invalid member id' });
  }
  const { name, joining_date, duration, contact_no, batch, payment_mode } = req.body;
  if (!name || !joining_date || !duration || !contact_no || !batch || !payment_mode) {
    return res.status(400).json({ message: 'Missing fields' });
  }
  try {
    const updated = await Member.findOneAndUpdate(
      { sno },
      { name, joining_date: new Date(joining_date), duration, contact_no, batch, payment_mode },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ message: 'Member not found' });
    }
    res.json({ message: 'Updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
