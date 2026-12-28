import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ManufacturersAPI } from './Manufacturers';
import { request } from './client';
import { API_CONFIG } from '@/src/config/api';
import { manufacturerInputFixture } from '@/src/test/fixtures';

vi.mock('./client', () => ({ request: vi.fn() }));

const mockedRequest = request as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => mockedRequest.mockClear());

describe.each([{ method: 'GET', url: API_CONFIG.MANUFACTURERS }])(
  'ManufacturersAPI.$method $url',
  ({ method: _method, url }) => {
    it('list calls request with GET and built query', async () => {
      mockedRequest.mockResolvedValue({ data: [], meta: { total: 0 } });
      await ManufacturersAPI.list({ page: 1, limit: 10 });
      expect(mockedRequest).toHaveBeenCalledWith(`${url}?page=1&limit=10`);
    });

    it('get calls request with GET to url/:id', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await ManufacturersAPI.get(1);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`);
    });

    it('create calls request with POST and JSON body', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await ManufacturersAPI.create(manufacturerInputFixture);
      expect(mockedRequest).toHaveBeenCalledWith(url, {
        method: 'POST',
        body: JSON.stringify(manufacturerInputFixture),
      });
    });

    it('update calls request with PUT to url/:id and JSON body', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await ManufacturersAPI.update(1, manufacturerInputFixture);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`, {
        method: 'PUT',
        body: JSON.stringify(manufacturerInputFixture),
      });
    });

    it('delete calls request with DELETE to url/:id', async () => {
      mockedRequest.mockResolvedValue(undefined);
      await ManufacturersAPI.delete(1);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`, { method: 'DELETE' });
    });
  },
);
