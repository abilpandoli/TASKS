import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { auth } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

interface AuthRequest {
  user?: { id: number };
}

// Get all tasks for the user
router.get('/', auth as any, async (req: any, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.user.id },
      include: { group: true },
      orderBy: { deadline: 'asc' }
    });
    res.json(tasks);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Get all groups for the user
router.get('/groups', auth as any, async (req: any, res) => {
  try {
    const groups = await prisma.taskGroup.findMany({
      where: { userId: req.user.id },
      include: { tasks: true }
    });
    res.json(groups);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch groups' });
  }
});

// Create a new group
router.post('/groups', auth as any, async (req: any, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Group name required' });
    }

    const group = await prisma.taskGroup.create({
      data: { name, userId: req.user.id }
    });
    res.status(201).json(group);
  } catch (e: any) {
    if (e.code === 'P2002') {
      res.status(400).json({ error: 'Group name already exists' });
    } else {
      res.status(500).json({ error: 'Failed to create group' });
    }
  }
});

// Create a new task
router.post('/', auth as any, async (req: any, res) => {
  try {
    const { title, description, deadline, groupId } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: 'Task title required' });
    }

    const task = await prisma.task.create({
      data: {
        title,
        description,
        deadline: deadline ? new Date(deadline) : null,
        groupId: groupId || null,
        userId: req.user.id
      },
      include: { group: true }
    });
    res.status(201).json(task);
  } catch (e) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Get a specific task
router.get('/:id', auth as any, async (req: any, res) => {
  try {
    const task = await prisma.task.findFirst({
      where: { id: Number(req.params.id), userId: req.user.id },
      include: { group: true }
    });
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(task);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

// Update a task
router.patch('/:id', auth as any, async (req: any, res) => {
  try {
    const { title, description, completed, deadline, groupId } = req.body;
    
    // Verify ownership
    const existingTask = await prisma.task.findFirst({
      where: { id: Number(req.params.id), userId: req.user.id }
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = await prisma.task.update({
      where: { id: Number(req.params.id) },
      data: {
        title: title !== undefined ? title : undefined,
        description: description !== undefined ? description : undefined,
        completed: completed !== undefined ? completed : undefined,
        deadline: deadline !== undefined ? (deadline ? new Date(deadline) : null) : undefined,
        groupId: groupId !== undefined ? groupId : undefined
      },
      include: { group: true }
    });
    
    res.json(task);
  } catch (e) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Delete a task
router.delete('/:id', auth as any, async (req: any, res) => {
  try {
    const existingTask = await prisma.task.findFirst({
      where: { id: Number(req.params.id), userId: req.user.id }
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await prisma.task.delete({
      where: { id: Number(req.params.id) }
    });
    
    res.json({ message: 'Task deleted' });
  } catch (e) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

export default router;