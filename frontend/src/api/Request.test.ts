import { describe, it, expect } from 'vitest';
import { buildQuery } from './Request';

describe('buildQuery', () => {
  it('returns the url unchanged when no options are given', () => {
    expect(buildQuery('/cars')).toBe('/cars');
  });

  it('appends filters as filter[key]=value', () => {
    expect(buildQuery('/cars', { filters: { manufacturer_id: '1' } })).toBe(
      '/cars?filter%5Bmanufacturer_id%5D=1',
    );
  });

  it('appends sort as sort[key]=value', () => {
    expect(buildQuery('/cars', { sort: { price: 'desc' } })).toBe('/cars?sort%5Bprice%5D=desc');
  });

  it('appends page and limit', () => {
    expect(buildQuery('/cars', { page: 2, limit: 10 })).toBe('/cars?page=2&limit=10');
  });

  it('combines all options in stable order', () => {
    expect(
      buildQuery('/cars', {
        filters: { status: 'active' },
        sort: { year: 'asc' },
        page: 1,
        limit: 20,
      }),
    ).toBe('/cars?filter%5Bstatus%5D=active&sort%5Byear%5D=asc&page=1&limit=20');
  });

  it('URL input: mutates url.search and returns the query string (current behaviour)', () => {
    const url = new URL('http://127.0.0.1:8000/api/v1/cars');
    const result = buildQuery(url, { page: 3 });
    expect(url.search).toBe('?page=3');
    // BUG: returns query string instead of full URL (see report)
    expect(result).toBe('page=3');
  });

  it('omits undefined page and limit', () => {
    expect(buildQuery('/cars', { page: undefined, limit: undefined })).toBe('/cars');
  });

  it('returns just the url for empty options', () => {
    expect(buildQuery('/cars', {})).toBe('/cars');
  });
});
