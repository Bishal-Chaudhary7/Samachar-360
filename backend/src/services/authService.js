const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const {
  createUser,
  findUserByEmail,
} = require('../models/userModel')

// Register a new reader
const registerUser = async (name, email, password) => {
  const normalizedEmail = email.trim().toLowerCase()

  // Check whether the email already exists
  const existingUser = await findUserByEmail(normalizedEmail)

  if (existingUser) {
    throw new Error('Email is already registered')
  }

  // Hash the password
  const passwordHash = await bcrypt.hash(password, 12)

  // Save the user in PostgreSQL
  const user = await createUser(
    name.trim(),
    normalizedEmail,
    passwordHash
  )

  return user
}

// Login an existing user
const loginUser = async (email, password) => {
  const normalizedEmail = email.trim().toLowerCase()

  // Find user by email
  const user = await findUserByEmail(normalizedEmail)

  if (!user) {
    throw new Error('Invalid email or password')
  }

  // Compare entered password with hashed password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.password_hash
  )

  if (!isPasswordValid) {
    throw new Error('Invalid email or password')
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      id: user.id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: '1d',
    }
  )

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  }
}

module.exports = {
  registerUser,
  loginUser,
}