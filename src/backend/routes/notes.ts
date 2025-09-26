import { Router, Response } from 'express';
import prisma from '../config/database';
import { authenticateToken } from '../middleware/auth';
import { validate, createNoteSchema, updateNoteSchema, idParamSchema } from '../middleware/validation';
import { AuthenticatedRequest, CreateNoteData, UpdateNoteData } from '../types';

const router = Router();

// Apply authentication middleware to all routes
router.use(authenticateToken);

// POST /notes - Create note
router.post('/', validate(createNoteSchema), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, content }: CreateNoteData = req.body;
    const userId = req.user!.id;

    const note = await prisma.note.create({
      data: {
        title,
        content,
        userId
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      }
    });

    res.status(201).json({
      message: 'Note created successfully',
      note
    });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /notes - Get all notes for user
router.get('/', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.id;

    const notes = await prisma.note.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      }
    });

    res.json({
      notes,
      count: notes.length
    });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /notes/:id - Get note by id
router.get('/:id', validate(idParamSchema, 'params'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    const note = await prisma.note.findFirst({
      where: {
        id,
        userId // Ensure user can only access their own notes
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true
          }
        }
      }
    });

    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }

    res.json({ note });
  } catch (error) {
    console.error('Get note error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// PATCH /notes/:id - Update note
router.patch('/:id', 
  validate(idParamSchema, 'params'),
  validate(updateNoteSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id } = req.params;
      const userId = req.user!.id;
      const updateData: UpdateNoteData = req.body;

      // Check if note exists and belongs to user
      const existingNote = await prisma.note.findFirst({
        where: {
          id,
          userId
        }
      });

      if (!existingNote) {
        return res.status(404).json({ error: 'Note not found' });
      }

      // Update note
      const updatedNote = await prisma.note.update({
        where: { id },
        data: updateData,
        include: {
          user: {
            select: {
              id: true,
              email: true,
              name: true
            }
          }
        }
      });

      res.json({
        message: 'Note updated successfully',
        note: updatedNote
      });
    } catch (error) {
      console.error('Update note error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// DELETE /notes/:id - Delete note
router.delete('/:id', validate(idParamSchema, 'params'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // Check if note exists and belongs to user
    const existingNote = await prisma.note.findFirst({
      where: {
        id,
        userId
      }
    });

    if (!existingNote) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Delete note
    await prisma.note.delete({
      where: { id }
    });

    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
