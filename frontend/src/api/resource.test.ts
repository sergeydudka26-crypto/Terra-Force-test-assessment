import { describe, it, expect, vi, beforeEach } from 'vitest';
import { request } from './client';
import { createResource } from './resource';

vi.mock('./client', () => ({
  request: vi.fn(),
}));

const mockedRequest = request as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => {
  mockedRequest.mockClear();
});

describe('createResource', () => {
  const api = createResource<{ id: number; name: string }, { name: string }>('/test');

  it('list sends GET with built query and returns data and total', async () => {
    mockedRequest.mockResolvedValue({ data: [{ id: 1, name: 'A' }], meta: { total: 5 } });

    const result = await api.list({ filters: { name: 'A' }, page: 1, limit: 10 });

    expect(mockedRequest).toHaveBeenCalledWith('/test?filter%5Bname%5D=A&page=1&limit=10');
    expect(result).toEqual({ data: [{ id: 1, name: 'A' }], total: 5 });
  });

  it('list with no options sends plain GET', async () => {
    mockedRequest.mockResolvedValue({ data: [], meta: { total: 0 } });

    await api.list();

    expect(mockedRequest).toHaveBeenCalledWith('/test');
  });

  it('get sends GET to /path/:id', async () => {
    mockedRequest.mockResolvedValue({ data: { id: 2, name: 'B' }, meta: {} });

    const result = await api.get(2);

    expect(mockedRequest).toHaveBeenCalledWith('/test/2');
    expect(result).toEqual({ id: 2, name: 'B' });
  });

  it('create sends POST with JSON body', async () => {
    mockedRequest.mockResolvedValue({ data: { id: 3, name: 'C' } });

    const result = await api.create({ name: 'C' });

    expect(mockedRequest).toHaveBeenCalledWith('/test', {
      method: 'POST',
      body: JSON.stringify({ name: 'C' }),
    });
    expect(result).toEqual({ id: 3, name: 'C' });
  });

  it('update sends PUT to /path/:id with JSON body', async () => {
    mockedRequest.mockResolvedValue({ data: { id: 4, name: 'D' } });

    const result = await api.update(4, { name: 'D' });

    expect(mockedRequest).toHaveBeenCalledWith('/test/4', {
      method: 'PUT',
      body: JSON.stringify({ name: 'D' }),
    });
    expect(result).toEqual({ id: 4, name: 'D' });
  });

  it('delete sends DELETE to /path/:id', async () => {
    mockedRequest.mockResolvedValue(undefined);

    await api.delete(5);

    expect(mockedRequest).toHaveBeenCalledWith('/test/5', { method: 'DELETE' });
  });
});
