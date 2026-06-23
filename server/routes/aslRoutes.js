import express from 'express';
import { connectToDatabase } from '../lib/db.js';

const router = express.Router();

router.get('/asl-sign/:word', async (req, res) => {
  const { word } = req.params;
  try {
    const db = await connectToDatabase();
    const [rows] = await db.query('SELECT * FROM asl_signs WHERE word = ?', [word]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Sign not found' });
    }

    return res.status(200).json(rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Get all ASL signs
router.get('/asl-signs', async (req, res) => {
  try {
    const db = await connectToDatabase();
    const [rows] = await db.query('SELECT * FROM asl_signs ORDER BY id ASC');
    return res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Error fetching ASL signs' });
  }
});

// Add a new sign
router.post('/asl-signs', async (req, res) => {
  const { word, youtube_url, description } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query('INSERT INTO asl_signs (word, youtube_url, description) VALUES (?, ?, ?)', [word, youtube_url, description]);
    res.status(201).json({ message: 'Sign added' });
  } catch (err) {
    res.status(500).json({ message: 'Error adding sign' });
  }
});

// Update a sign
router.put('/asl-signs/:id', async (req, res) => {
  const { id } = req.params;
  const { word, youtube_url, description } = req.body;
  try {
    const db = await connectToDatabase();
    await db.query('UPDATE asl_signs SET word = ?, youtube_url = ?, description = ? WHERE id = ?', [word, youtube_url, description, id]);
    res.status(200).json({ message: 'Sign updated' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating sign' });
  }
});

// Delete a sign
router.delete('/asl-signs/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const db = await connectToDatabase();
    await db.query('DELETE FROM asl_signs WHERE id = ?', [id]);
    res.status(200).json({ message: 'Sign deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting sign' });
  }
});



export default router;
