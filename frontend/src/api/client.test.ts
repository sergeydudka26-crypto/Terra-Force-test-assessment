import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { http, HttpResponse } from 'msw';
import { server } from '@/src/test/server';
import { request, ApiError } from './client';

const BASE_URL = 'http://127.0.0.1:8000/api/v1';

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  server.resetHandlers();
});

const json = (body: Record<string, unknown>, status = 200) =>
  HttpResponse.json(body as unknown as never, {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

describe('request', () => {
  it('sends Authorization header when token exists', async () => {
    localStorage.setItem('token', 'secret-token');
    let capturedInit: RequestInit | undefined;
    server.use(
      http.get(`${BASE_URL}/test`, async ({ request }) => {
        capturedInit = request as unknown as RequestInit;
        return json({ ok: true });
      }),
    );

    await request('/test');

    const headers = capturedInit?.headers as Headers | undefined;
    expect(headers?.get('Authorization')).toBe('Bearer secret-token');
  });

  it('uses a supported stored locale for the Accept-Language header', async () => {
    localStorage.setItem('locale', 'de');
    let capturedLanguage: string | null = null;
    server.use(
      http.get(`${BASE_URL}/test`, async ({ request }) => {
        capturedLanguage = request.headers.get('Accept-Language');
        return json({ ok: true });
      }),
    );

    await request('/test');

    expect(capturedLanguage).toBe('de');
  });

  it('does not send Authorization header when no token', async () => {
    let capturedInit: RequestInit | undefined;
    server.use(
      http.get(`${BASE_URL}/test`, async ({ request }) => {
        capturedInit = request as unknown as RequestInit;
        return json({ ok: true });
      }),
    );

    await request('/test');

    const headers = capturedInit?.headers as Headers | undefined;
    expect(headers?.get('Authorization')).toBeNull();
  });

  it('throws ApiError with message from JSON body', async () => {
    server.use(http.get(`${BASE_URL}/test`, () => json({ message: 'Not found' }, 404)));

    await expect(request('/test')).rejects.toMatchObject(new ApiError(404, 'Not found'));
  });

  it('throws ApiError with Unknown error when body is not JSON', async () => {
    server.use(
      http.get(
        `${BASE_URL}/test`,
        () => new Response('not json', { status: 500, headers: { 'Content-Type': 'text/plain' } }),
      ),
    );

    await expect(request('/test')).rejects.toMatchObject(new ApiError(500, 'Unknown error'));
  });

  it('returns undefined for 204 response', async () => {
    server.use(http.get(`${BASE_URL}/test`, () => new Response(null, { status: 204 })));

    const result = await request<void>('/test');
    expect(result).toBeUndefined();
  });

  it('parses JSON body for successful response', async () => {
    server.use(http.get(`${BASE_URL}/test`, () => json({ id: 1 })));

    const result = await request<{ id: number }>('/test');
    expect(result).toEqual({ id: 1 });
  });
});
