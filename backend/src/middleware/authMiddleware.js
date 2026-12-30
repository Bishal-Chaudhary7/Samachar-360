const jwt = require('jsonwebtoken')

// Verify user authentication
const protect = (req, res, next) => {
  try {
    // Get JWT from HTTP-only cookie
    const token = req.cookies.samachar_token

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Please log in to access this resource',
      })
    }

    // Verify JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // Attach user information to request
    req.user = {
      id: decoded.id,
      role: decoded.role,
    }

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session. Please log in again.',
    })
  }
}

// Check user role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to access this resource',
      })
    }

    next()
  }
}

module.exports = {
  protect,
  authorize,
}