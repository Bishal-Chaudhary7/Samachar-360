
const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require('../models/categoryModel')

// Create category
const addCategory = async (name_en, name_np, slug) => {
  const normalizedSlug = slug.trim().toLowerCase()

  const category = await createCategory(
    name_en.trim(),
    name_np.trim(),
    normalizedSlug
  )

  return category
}

// Get all categories
const fetchAllCategories = async () => {
  return await getAllCategories()
}

// Get category by ID
const fetchCategoryById = async (id) => {
  const category = await getCategoryById(id)

  if (!category) {
    throw new Error('Category not found')
  }

  return category
}

// Update category
const editCategory = async (id, name_en, name_np, slug) => {
  const existingCategory = await getCategoryById(id)

  if (!existingCategory) {
    throw new Error('Category not found')
  }

  const category = await updateCategory(
    id,
    name_en.trim(),
    name_np.trim(),
    slug.trim().toLowerCase()
  )

  return category
}

// Delete category
const removeCategory = async (id) => {
  const existingCategory = await getCategoryById(id)

  if (!existingCategory) {
    throw new Error('Category not found')
  }

  return await deleteCategory(id)
}

module.exports = {
  addCategory,
  fetchAllCategories,
  fetchCategoryById,
  editCategory,
  removeCategory,
}
