
const express = require('express')

const {
  create,
  getAll,
  getOne,
  update,
  remove,
} = require('../controllers/categoryController')

const {
  protect,
  authorize,
} = require('../middleware/authMiddleware')

const router = express.Router()

// Public routes
router.get('/', getAll)
router.get('/:id', getOne)

// Admin and editor routes
router.post('/', protect, authorize('admin', 'editor'), create)
router.put('/:id', protect, authorize('admin', 'editor'), update)

// Admin only
router.delete('/:id', protect, authorize('admin'), remove)

module.exports = router
