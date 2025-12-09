const express = require('express');
const { register, login, getMe, logout, updateProfile, updateProfilePicture } = require('../controllers/authController');
const { isAuthenticated } = require('../middlewares/auth');
const upload = require('../middlewares/upload');
// const { path } = require('../app');
const authRouter = express.Router();


// public routes
authRouter.post('/register', register);
authRouter.post('/login', login);

// protected routes
authRouter.get('/getMe', isAuthenticated, getMe);
authRouter.post('/logout', isAuthenticated, logout);
authRouter.put('/profile', isAuthenticated, updateProfile);
authRouter.post('/profile-picture', isAuthenticated, upload.single('profilePicture'), updateProfilePicture);

/*(req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file' });
  res.json({ path: `/uploads/${req.file.filename}`, originalName: req.file.originalname });
});*/



module.exports = authRouter;