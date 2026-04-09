import express from 'express';
import { AuthController } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';
import { validate, schemas } from '../middleware/validation.js';

const router = express.Router();

// Routes publiques
router.post('/register', validate(schemas.register), AuthController.register);
router.post('/login', validate(schemas.login), AuthController.login);

// Routes protégées
router.get('/profile', authenticateToken, AuthController.getProfile);
router.put('/profile', authenticateToken, validate(schemas.updateProfile), AuthController.updateProfile);
router.put('/password', authenticateToken, validate(schemas.changePassword), AuthController.changePassword);
router.delete('/account', authenticateToken, validate(schemas.deleteAccount), AuthController.deleteAccount);

export default router;
