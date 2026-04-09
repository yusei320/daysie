import Joi from 'joi';

// Schémas de validation
export const schemas = {
  // Authentification
  register: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Email invalide',
      'any.required': 'Email requis'
    }),
    password: Joi.string().min(6).required().messages({
      'string.min': 'Le mot de passe doit contenir au moins 6 caractères',
      'any.required': 'Mot de passe requis'
    }),
    name: Joi.string().min(2).max(100).required().messages({
      'string.min': 'Le nom doit contenir au moins 2 caractères',
      'string.max': 'Le nom ne peut pas dépasser 100 caractères',
      'any.required': 'Nom requis'
    }),
    role: Joi.string().valid('admin', 'user').default('user')
  }),

  login: Joi.object({
    email: Joi.string().email().required().messages({
      'string.email': 'Email invalide',
      'any.required': 'Email requis'
    }),
    password: Joi.string().required().messages({
      'any.required': 'Mot de passe requis'
    })
  }),

  // Clients
  client: Joi.object({
    name: Joi.string().min(2).max(200).required().messages({
      'string.min': 'Le nom doit contenir au moins 2 caractères',
      'string.max': 'Le nom ne peut pas dépasser 200 caractères',
      'any.required': 'Nom requis'
    }),
    email: Joi.string().email().allow('').messages({
      'string.email': 'Email invalide'
    }),
    phone: Joi.string().max(20).allow('').messages({
      'string.max': 'Le téléphone ne peut pas dépasser 20 caractères'
    }),
    address: Joi.string().max(500).allow(''),
    company: Joi.string().max(200).allow(''),
    siret: Joi.string().max(14).allow('').messages({
      'string.max': 'Le SIRET ne peut pas dépasser 14 caractères'
    }),
    status: Joi.string().valid('active', 'inactive', 'prospect').default('active'),
    notes: Joi.string().max(2000).allow('')
  }),

  // Projets
  project: Joi.object({
    name: Joi.string().min(2).max(200).required().messages({
      'string.min': 'Le nom doit contenir au moins 2 caractères',
      'string.max': 'Le nom ne peut pas dépasser 200 caractères',
      'any.required': 'Nom requis'
    }),
    description: Joi.string().max(2000).allow(''),
    client_id: Joi.number().integer().positive().required().messages({
      'any.required': 'Client requis'
    }),
    status: Joi.string().valid('planning', 'in_progress', 'completed', 'cancelled').default('planning'),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
    start_date: Joi.date().allow(null),
    end_date: Joi.date().allow(null).min(Joi.ref('start_date')),
    budget: Joi.number().min(0).default(0)
  }),

  // Tâches
  task: Joi.object({
    title: Joi.string().min(2).max(200).required().messages({
      'string.min': 'Le titre doit contenir au moins 2 caractères',
      'string.max': 'Le titre ne peut pas dépasser 200 caractères',
      'any.required': 'Titre requis'
    }),
    description: Joi.string().max(2000).allow(''),
    project_id: Joi.number().integer().positive().required().messages({
      'any.required': 'Projet requis'
    }),
    assigned_to: Joi.number().integer().positive().allow(null),
    status: Joi.string().valid('todo', 'in_progress', 'completed', 'cancelled').default('todo'),
    priority: Joi.string().valid('low', 'medium', 'high', 'urgent').default('medium'),
    due_date: Joi.date().allow(null),
    estimated_hours: Joi.number().min(0).allow(null)
  }),

  // Factures
  invoice: Joi.object({
    client_id: Joi.number().integer().positive().required().messages({
      'any.required': 'Client requis'
    }),
    project_id: Joi.number().integer().positive().allow(null),
    issue_date: Joi.date().required().messages({
      'any.required': 'Date d\'émission requise'
    }),
    due_date: Joi.date().min(Joi.ref('issue_date')).required().messages({
      'any.required': 'Date d\'échéance requise',
      'date.min': 'La date d\'échéance doit être postérieure à la date d\'émission'
    }),
    status: Joi.string().valid('draft', 'sent', 'paid', 'overdue', 'cancelled').default('draft'),
    notes: Joi.string().max(2000).allow(''),
    items: Joi.array().items(
      Joi.object({
        description: Joi.string().min(1).max(500).required(),
        quantity: Joi.number().min(0).required(),
        unit_price: Joi.number().min(0).required()
      })
    ).min(1).required().messages({
      'array.min': 'Au moins un article est requis'
    })
  }),

  // Transactions
  transaction: Joi.object({
    type: Joi.string().valid('income', 'expense').required().messages({
      'any.required': 'Type requis'
    }),
    amount: Joi.number().min(0).required().messages({
      'any.required': 'Montant requis'
    }),
    description: Joi.string().max(500).allow(''),
    category: Joi.string().max(100).allow(''),
    reference: Joi.string().max(100).allow(''),
    date: Joi.date().required().messages({
      'any.required': 'Date requise'
    }),
    invoice_id: Joi.number().integer().positive().allow(null)
  }),

  // Profil utilisateur
  updateProfile: Joi.object({
    name: Joi.string().min(2).max(100).messages({
      'string.min': 'Le nom doit contenir au moins 2 caractères',
      'string.max': 'Le nom ne peut pas dépasser 100 caractères'
    }),
    email: Joi.string().email().messages({
      'string.email': 'Email invalide'
    }),
    avatar: Joi.string().allow('')
  }),

  // Changement de mot de passe
  changePassword: Joi.object({
    currentPassword: Joi.string().required().messages({
      'any.required': 'Mot de passe actuel requis'
    }),
    newPassword: Joi.string().min(6).required().messages({
      'string.min': 'Le nouveau mot de passe doit contenir au moins 6 caractères',
      'any.required': 'Nouveau mot de passe requis'
    })
  }),

  // Suppression de compte
  deleteAccount: Joi.object({
    password: Joi.string().required().messages({
      'any.required': 'Mot de passe requis'
    })
  })
};

// Middleware de validation
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    try {
      const { error, value } = schema.validate(req[source], {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        const errors = error.details.map(detail => ({
          field: detail.path.join('.'),
          message: detail.message
        }));
        
        return res.status(400).json({
          success: false,
          message: 'Données invalides',
          errors
        });
      }

      req[source] = value;
      next();
    } catch (validationError) {
      console.error('Erreur validation:', validationError);
      return res.status(500).json({
        success: false,
        message: 'Erreur de validation'
      });
    }
  };
};
