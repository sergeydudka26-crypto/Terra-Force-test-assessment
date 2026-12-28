import { http, HttpResponse } from 'msw';
import {
  carFixture,
  dealerFixture,
  employeeFixture,
  manufacturerFixture,
  saleFixture,
  translateFixture,
  userFixture,
} from './fixtures';

const baseUrl = 'http://127.0.0.1:8000/api/v1';

export const handlers = [
  // Auth
  http.post(`${baseUrl}/auth/login`, () =>
    HttpResponse.json({ data: { access_token: 'test-token', token_type: 'Bearer' } }),
  ),
  http.post(`${baseUrl}/auth/logout`, () => new HttpResponse(null, { status: 204 })),
  http.get(`${baseUrl}/auth/me`, () => HttpResponse.json({ data: userFixture })),

  // Cars
  http.get(`${baseUrl}/cars`, () => HttpResponse.json({ data: [carFixture], meta: { total: 1 } })),
  http.get(`${baseUrl}/cars/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...carFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/cars`, () => HttpResponse.json({ data: carFixture }, { status: 201 })),
  http.put(`${baseUrl}/cars/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...carFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/cars/:id`, () => new HttpResponse(null, { status: 204 })),

  // Dealers
  http.get(`${baseUrl}/dealers`, () =>
    HttpResponse.json({ data: [dealerFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/dealers/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...dealerFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/dealers`, () =>
    HttpResponse.json({ data: dealerFixture }, { status: 201 }),
  ),
  http.put(`${baseUrl}/dealers/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...dealerFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/dealers/:id`, () => new HttpResponse(null, { status: 204 })),

  // Employees
  http.get(`${baseUrl}/employees`, () =>
    HttpResponse.json({ data: [employeeFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/employees/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...employeeFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/employees`, () =>
    HttpResponse.json({ data: employeeFixture }, { status: 201 }),
  ),
  http.put(`${baseUrl}/employees/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...employeeFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/employees/:id`, () => new HttpResponse(null, { status: 204 })),

  // Manufacturers
  http.get(`${baseUrl}/manufacturers`, () =>
    HttpResponse.json({ data: [manufacturerFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/manufacturers/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...manufacturerFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/manufacturers`, () =>
    HttpResponse.json({ data: manufacturerFixture }, { status: 201 }),
  ),
  http.put(`${baseUrl}/manufacturers/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...manufacturerFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/manufacturers/:id`, () => new HttpResponse(null, { status: 204 })),

  // Users
  http.get(`${baseUrl}/users`, () =>
    HttpResponse.json({ data: [userFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/users/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...userFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/users`, () => HttpResponse.json({ data: userFixture }, { status: 201 })),
  http.put(`${baseUrl}/users/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...userFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/users/:id`, () => new HttpResponse(null, { status: 204 })),

  // Sales
  http.get(`${baseUrl}/sales`, () =>
    HttpResponse.json({ data: [saleFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/sales/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...saleFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/sales`, () => HttpResponse.json({ data: saleFixture }, { status: 201 })),
  http.put(`${baseUrl}/sales/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...saleFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/sales/:id`, () => new HttpResponse(null, { status: 204 })),

  // Translates
  http.get(`${baseUrl}/translates`, () =>
    HttpResponse.json({ data: [translateFixture], meta: { total: 1 } }),
  ),
  http.get(`${baseUrl}/translates/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...translateFixture, id: Number(params.id) } }),
  ),
  http.post(`${baseUrl}/translates`, () =>
    HttpResponse.json({ data: translateFixture }, { status: 201 }),
  ),
  http.put(`${baseUrl}/translates/:id`, ({ params }) =>
    HttpResponse.json({ data: { ...translateFixture, id: Number(params.id) } }),
  ),
  http.delete(`${baseUrl}/translates/:id`, () => new HttpResponse(null, { status: 204 })),
];

export const errorHandlers = [
  http.post(`${baseUrl}/auth/login`, () =>
    HttpResponse.json({ message: 'Invalid credentials' }, { status: 401 }),
  ),
  http.get(`${baseUrl}/auth/me`, () =>
    HttpResponse.json({ message: 'Unauthorized' }, { status: 401 }),
  ),
  http.get(`${baseUrl}/cars`, () =>
    HttpResponse.json({ message: 'Server error' }, { status: 500 }),
  ),
  http.get(`${baseUrl}/cars/:id`, () =>
    HttpResponse.json({ message: 'Not found' }, { status: 404 }),
  ),
  http.post(`${baseUrl}/cars`, () =>
    HttpResponse.json(
      { message: 'Validation failed', errors: { model: ['Required'] } },
      { status: 422 },
    ),
  ),
];
