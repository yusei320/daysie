import express from 'express';
import { authenticateToken } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';
import { ClientController } from '../controllers/clientController.js';

const router = express.Router();

// Schémas de validation pour les clients
const clientSchemas = {
  create: {
    name: 'string|required',
    email: 'string|email',
    phone: 'string',
    address: 'string',
    company: 'string',
    siret: 'string',
    notes: 'string'
  },
  update: {
    name: 'string',
    email: 'string|email',
    phone: 'string',
    address: 'string',
    company: 'string',
    siret: 'string',
    notes: 'string',
    status: 'string|valid:active,inactive,prospect'
  }
};

// Routes publiques (protégées par authentification)
router.get('/', authenticateToken, ClientController.getClients);
router.get('/stats', authenticateToken, ClientController.getClientStats);
router.get('/:id', authenticateToken, ClientController.getClient);

// Routes protégées avec validation
router.post('/', authenticateToken, validate(clientSchemas.create), ClientController.createClient);
router.put('/:id', authenticateToken, validate(clientSchemas.update), ClientController.updateClient);
router.delete('/:id', authenticateToken, ClientController.deleteClient);

export default router;
