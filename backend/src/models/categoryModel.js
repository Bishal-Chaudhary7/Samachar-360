
const pool = require('../config/db')

// Create a new category
const createCategory = async (name_en, name_np, slug) => {
  const query = `
    INSERT INTO categories (name_en, name_np, slug)
    VALUES ($1, $2, $3)
    RETURNING *
  `

  const values = [name_en, name_np, slug]

  const result = await pool.query(query, values)

  return result.rows[0]
}

// Get all categories
const getAllCategories = async () => {
  const query = `
    SELECT *
    FROM categories
    ORDER BY created_at DESC
  `

  const result = await pool.query(query)

  return result.rows
}

// Get category by ID
const getCategoryById = async (id) => {
  const query = `
    SELECT *
    FROM categories
    WHERE id = $1
  `

  const result = await pool.query(query, [id])

  return result.rows[0]
}

// Update category
const updateCategory = async (id, name_en, name_np, slug) => {
  const query = `
    UPDATE categories
    SET
      name_en = $1,
      name_np = $2,
      slug = $3,
      updated_at = CURRENT_TIMESTAMP
    WHERE id = $4
    RETURNING *
  `

  const values = [name_en, name_np, slug, id]

  const result = await pool.query(query, values)

  return result.rows[0]
}

// Delete category
const deleteCategory = async (id) => {
  const query = `
    DELETE FROM categories
    WHERE id = $1
    RETURNING *
  `

  const result = await pool.query(query, [id])

  return result.rows[0]
}

module.exports = {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
}
