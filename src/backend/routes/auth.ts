import { Router, Request, Response } from 'express';
import prisma from '../config/database';
import { comparePassword, generateToken } from '../utils/auth';
import { validate, loginSchema } from '../middleware/validation';
import { LoginData } from '../types';

const router = Router();

// POST /login - Login user
router.post('/', validate(loginSchema), async (req: Request, res: Response) => {
  try {
    const { email, password }: LoginData = req.body;

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isPasswordValid = await comparePassword(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = generateToken({ id: user.id, email: user.email });

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        createdAt: user.createdAt
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
