
const express = require('express');
const router = express.Router();

const supabase = require('../supabase');
const verifyAdmin = require('../middleware/auth');

// GET all attendance records
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('attendance')
    .select('*');

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// GET employee attendance by employee_id
router.get('/:employee_id', async (req, res) => {
  const { employee_id } = req.params;

  const { data, error } = await supabase
    .from('attendance')
    .select('*')
    .eq('employee_id', employee_id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ADMIN ONLY: Add attendance
router.post('/', verifyAdmin, async (req, res) => {
  const { data, error } = await supabase
    .from('attendance')
    .insert([req.body])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ADMIN ONLY: Update attendance
router.put('/:employee_id', verifyAdmin, async (req, res) => {
  const { employee_id } = req.params;

  const { data, error } = await supabase
    .from('attendance')
    .update(req.body)
    .eq('employee_id', employee_id)
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});

// ADMIN ONLY: Delete attendance
router.delete('/:employee_id', verifyAdmin, async (req, res) => {
  const { employee_id } = req.params;

  const { error } = await supabase
    .from('attendance')
    .delete()
    .eq('employee_id', employee_id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({ success: true });
});

module.exports = router;
