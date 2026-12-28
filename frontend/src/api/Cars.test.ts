import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CarsAPI } from './Cars';
import { request } from './client';
import { API_CONFIG } from '@/src/config/api';
import { carInputFixture } from '@/src/test/fixtures';

vi.mock('./client', () => ({ request: vi.fn() }));

const mockedRequest = request as unknown as ReturnType<typeof vi.fn>;

beforeEach(() => mockedRequest.mockClear());

describe.each([{ method: 'GET', url: API_CONFIG.CARS }])(
  'CarsAPI.$method $url',
  ({ method: _method, url }) => {
    it('list calls request with GET and built query', async () => {
      mockedRequest.mockResolvedValue({ data: [], meta: { total: 0 } });
      await CarsAPI.list({ page: 1, limit: 10 });
      expect(mockedRequest).toHaveBeenCalledWith(`${url}?page=1&limit=10`);
    });

    it('get calls request with GET to url/:id', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await CarsAPI.get(1);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`);
    });

    it('create calls request with POST and JSON body', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await CarsAPI.create(carInputFixture);
      expect(mockedRequest).toHaveBeenCalledWith(url, {
        method: 'POST',
        body: JSON.stringify(carInputFixture),
      });
    });

    it('update calls request with PUT to url/:id and JSON body', async () => {
      mockedRequest.mockResolvedValue({ data: { id: 1 } });
      await CarsAPI.update(1, carInputFixture);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`, {
        method: 'PUT',
        body: JSON.stringify(carInputFixture),
      });
    });

    it('delete calls request with DELETE to url/:id', async () => {
      mockedRequest.mockResolvedValue(undefined);
      await CarsAPI.delete(1);
      expect(mockedRequest).toHaveBeenCalledWith(`${url}/1`, { method: 'DELETE' });
    });
  },
);
