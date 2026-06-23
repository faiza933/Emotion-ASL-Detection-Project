import express from 'express'
import { connectToDatabase } from '../lib/db.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const router = express.Router()

// Register route
router.post('/register', async (req, res) => {
  const { username, email, password } = req.body
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
    if (rows.length > 0) {
      return res.status(409).json({ message: 'User already existed' })
    }
    const hashPassword = await bcrypt.hash(password, 10)
    await db.query('INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)', [
      username,
      email,
      hashPassword,
      'user'
    ])
    return res.status(201).json({ message: 'User created successfully' })
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
})

// Login route
router.post('/login', async (req, res) => {
  const { email, password } = req.body
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not existed' })
    }
    const user = rows[0]
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(401).json({ message: 'Wrong password' })
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_KEY, { expiresIn: '3h' })
    return res.status(201).json({ token: token, role: user.role })
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
})

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization']
    if (!authHeader) return res.status(403).json({ message: 'No token provided' })

    const token = authHeader.split(' ')[1]
    if (!token) {
      return res.status(403).json({ message: 'No token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY)
    req.userId = decoded.id
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized or invalid token' })
  }
}

// Get user data
router.get('/home', verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase()
    const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [req.userId])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not existed' })
    }
    return res.status(201).json({ user: rows[0] })
  } catch (err) {
    return res.status(500).json({ message: 'Server error' })
  }
})

// Update user profile
router.put('/update', verifyToken, async (req, res) => {
  const { username, email } = req.body

  try {
    const db = await connectToDatabase()

    const [updateResult] = await db.query(
      'UPDATE users SET username = ?, email = ? WHERE id = ?',
      [username, email, req.userId]
    )

    if (updateResult.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found or no change made' })
    }

    const [updatedUser] = await db.query(
      'SELECT id, username, email, role FROM users WHERE id = ?',
      [req.userId]
    )

    return res.status(200).json({
      message: 'User updated successfully',
      user: updatedUser[0],
    })
  } catch (err) {
    return res.status(500).json({ message: 'Error updating profile', error: err.message })
  }
})

router.get('/users', verifyToken, async (req, res) => {
  try {
    const db = await connectToDatabase();
    const [adminCheck] = await db.query('SELECT role FROM users WHERE id = ?', [req.userId]);

    if (adminCheck.length === 0 || adminCheck[0].role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const [users] = await db.query('SELECT id, username, email, role FROM users');
    return res.status(200).json({ users });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router
