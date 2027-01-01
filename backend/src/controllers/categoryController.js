
const {
  addCategory,
  fetchAllCategories,
  fetchCategoryById,
  editCategory,
  removeCategory,
} = require('../services/categoryService')

// Create category
const create = async (req, res) => {
  try {
    const { name_en, name_np, slug } = req.body

    if (!name_en || !name_np || !slug) {
      return res.status(400).json({
        success: false,
        message: 'English name, Nepali name and slug are required',
      })
    }

    const category = await addCategory(name_en, name_np, slug)

    return res.status(201).json({
      success: true,
      message: 'Category created successfully',
      category,
    })
  } catch (error) {
    console.error('Create Category Error:', error.message)

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Category slug already exists',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to create category',
    })
  }
}

// Get all categories
const getAll = async (req, res) => {
  try {
    const categories = await fetchAllCategories()

    return res.status(200).json({
      success: true,
      count: categories.length,
      categories,
    })
  } catch (error) {
    console.error('Get Categories Error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
    })
  }
}

// Get category by ID
const getOne = async (req, res) => {
  try {
    const { id } = req.params

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID',
      })
    }

    const category = await fetchCategoryById(id)

    return res.status(200).json({
      success: true,
      category,
    })
  } catch (error) {
    console.error('Get Category Error:', error.message)

    if (error.message === 'Category not found') {
      return res.status(404).json({
        success: false,
        message: error.message,
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch category',
    })
  }
}

// Update category
const update = async (req, res) => {
  try {
    const { id } = req.params
    const { name_en, name_np, slug } = req.body

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID',
      })
    }

    if (!name_en || !name_np || !slug) {
      return res.status(400).json({
        success: false,
        message: 'English name, Nepali name and slug are required',
      })
    }

    const category = await editCategory(id, name_en, name_np, slug)

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      category,
    })
  } catch (error) {
    console.error('Update Category Error:', error.message)

    if (error.message === 'Category not found') {
      return res.status(404).json({
        success: false,
        message: error.message,
      })
    }

    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Category slug already exists',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to update category',
    })
  }
}

// Delete category
const remove = async (req, res) => {
  try {
    const { id } = req.params

    if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category ID',
      })
    }

    await removeCategory(id)

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully',
    })
  } catch (error) {
    console.error('Delete Category Error:', error.message)

    if (error.message === 'Category not found') {
      return res.status(404).json({
        success: false,
        message: error.message,
      })
    }

    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'Cannot delete this category because news posts are using it',
      })
    }

    return res.status(500).json({
      success: false,
      message: 'Failed to delete category',
    })
  }
}

module.exports = {
  create,
  getAll,
  getOne,
  update,
  remove,
}
