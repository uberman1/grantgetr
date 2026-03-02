import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { validateEnv } from '../src/lib/env';

describe('Environment Validation', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('should not throw when NODE_ENV is test and vars are missing', () => {
    process.env.NODE_ENV = 'test';
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    
    expect(() => validateEnv()).not.toThrow();
  });

  it('should throw when NODE_ENV is not test and vars are missing', () => {
    process.env.NODE_ENV = 'development';
    delete process.env.SUPABASE_URL;
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    
    expect(() => validateEnv()).toThrow('Missing required environment variables');
  });

  it('should not throw when NODE_ENV is not test but vars are present', () => {
    process.env.NODE_ENV = 'development';
    process.env.SUPABASE_URL = 'http://localhost';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'secret';
    
    expect(() => validateEnv()).not.toThrow();
  });
});
