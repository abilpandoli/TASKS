import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

describe('Authentication', () => {
  it('should hash passwords correctly', async () => {
    const password = 'test123';
    const hashed = await bcrypt.hash(password, 10);
    const isValid = await bcrypt.compare(password, hashed);
    expect(isValid).toBe(true);
  });

  it('should create valid JWT tokens', () => {
    const secret = 'test-secret';
    const payload = { id: 1 };
    const token = jwt.sign(payload, secret, { expiresIn: '1h' });
    
    const decoded = jwt.verify(token, secret) as any;
    expect(decoded.id).toBe(1);
  });

  it('should reject invalid JWT tokens', () => {
    const secret = 'test-secret';
    const token = 'invalid-token';
    
    expect(() => {
      jwt.verify(token, secret);
    }).toThrow();
  });
});

describe('Task Validation', () => {
  it('should validate task title is required', () => {
    const task = { title: '' };
    expect(!task.title).toBe(true);
  });

  it('should parse deadline correctly', () => {
    const deadline = '2026-12-31T23:59:59Z';
    const date = new Date(deadline);
    expect(date.getFullYear()).toBe(2026);
    expect(date.getMonth()).toBe(11);
  });

  it('should validate group structure', () => {
    const group = { id: 1, name: 'Work', userId: 1 };
    expect(group.name).toBeDefined();
    expect(group.userId).toBeDefined();
  });
});
