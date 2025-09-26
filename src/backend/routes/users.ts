import { Router, Request, Response } from 'express';
import prisma from '../config/database';
import { hashPassword, generateToken } from '../utils/auth';
import { validate, createUserSchema } from '../middleware/validation';
import { CreateUserData } from '../types';

const router = Router();

// POST /users - Create user (signup)
router.post('/', validate(createUserSchema), async (req: Request, res: Response) => {
  try {
    const { email, password, name }: CreateUserData = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({ error: 'User with this email already exists' });
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true
      }
    });

    // Generate JWT token
    const token = generateToken({ id: user.id, email: user.email });

    res.status(201).json({
      message: 'User created successfully',
      user,
      token
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


export default router;
