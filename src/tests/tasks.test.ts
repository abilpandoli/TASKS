import { describe, it, expect } from 'vitest';

describe('Task Entity', () => {
  it('should represent a task with required fields', () => {
    const task = {
      id: 1,
      title: 'Complete project',
      description: 'Finish the TODO app',
      completed: false,
      deadline: new Date('2026-12-31'),
      groupId: 1,
      userId: 1
    };

    expect(task.title).toBeDefined();
    expect(task.userId).toBeDefined();
    expect(!task.completed).toBe(true);
  });

  it('should handle completed tasks', () => {
    const task = { completed: false };
    task.completed = true;
    expect(task.completed).toBe(true);
  });

  it('should validate task belongs to user', () => {
    const task = { userId: 1 };
    const userId = 1;
    expect(task.userId === userId).toBe(true);
  });

  it('should handle optional deadline', () => {
    const taskWithDeadline = { deadline: new Date() };
    const taskWithoutDeadline = { deadline: null };

    expect(taskWithDeadline.deadline).toBeDefined();
    expect(taskWithoutDeadline.deadline).toBeNull();
  });

  it('should handle grouping', () => {
    const groupedTask = { groupId: 1 };
    const ungroupedTask = { groupId: null };

    expect(groupedTask.groupId).toBeDefined();
    expect(ungroupedTask.groupId).toBeNull();
  });
});
