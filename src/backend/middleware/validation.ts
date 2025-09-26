import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';

// User validation schemas
export const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().optional()
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Note validation schemas
export const createNoteSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  content: Joi.string().optional()
});

export const updateNoteSchema = Joi.object({
  title: Joi.string().min(1).max(255).optional(),
  content: Joi.string().optional()
}).min(1); // At least one field must be provided

export const idParamSchema = Joi.object({
  id: Joi.string().required()
});

// Validation middleware factory
export const validate = (schema: Joi.ObjectSchema, property: 'body' | 'params' | 'query' = 'body') => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req[property]);
    
    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return res.status(400).json({ error: errorMessage });
    }
    
    next();
  };
};
