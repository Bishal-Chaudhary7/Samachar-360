require('dotenv').config()

const bcrypt = require('bcryptjs')
const pool = require('../config/db')

const createAdmin = async () => {
  try {
    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('Admin environment variables are missing')
    }

    const email = ADMIN_EMAIL.trim().toLowerCase()

    // Check whether the email already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )

    if (existingUser.rows.length > 0) {
      throw new Error('This email is already registered')
    }

    // Hash admin password
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12)

    // Create admin account
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, 'admin')
       RETURNING id, name, email, role`,
      [ADMIN_NAME.trim(), email, passwordHash]
    )

    console.log('Admin account created successfully!')
    console.log(result.rows[0])

  } catch (error) {
    console.error('Admin Creation Error:', error.message)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

createAdmin()