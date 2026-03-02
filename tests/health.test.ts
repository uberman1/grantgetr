import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

describe('Health Endpoint', () => {
  it('should return 200 OK and service name', async () => {
    const app = createApp();
    const response = await request(app).get('/health');
    
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ ok: true, service: 'grantgetr' });
  });
});
