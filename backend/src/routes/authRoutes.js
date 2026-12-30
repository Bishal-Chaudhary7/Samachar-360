const express = require('express')

const {
  register,
  login,
  getMe,
} = require('../controllers/authController')
const {
  protect,
} = require('../middleware/authMiddleware')

const router = express.Router()

// Register a new reader
router.post('/register', register)

// Login an existing user
router.post('/login', login)

router.get('/me',protect,getMe)

module.exports = router