import type { Car } from '@/src/types/Car';
import type { CarInput } from '@/src/types/Car';
import type { Dealer } from '@/src/types/Dealer';
import type { DealerInput } from '@/src/types/Dealer';
import type { Employee } from '@/src/types/Employee';
import type { EmployeeInput } from '@/src/types/Employee';
import type { Manufacturer } from '@/src/types/Manufacturer';
import type { ManufacturerInput } from '@/src/types/Manufacturer';
import type { Sale } from '@/src/types/Sale';
import type { SaleInput } from '@/src/types/Sale';
import type { Translate } from '@/src/api/Translates';
import type { User } from '@/src/types/User';
import type { UserInput } from '@/src/types/User';

export const carInputFixture: CarInput = {
  manufacturer_id: 1,
  dealer_id: 1,
  model: 'Model S',
  color: 'Red',
  vin: '1HGCM82633A123456',
  engine_volume: 2.0,
  status: 'active',
  transmission: 'automatic',
  drive_type: 'awd',
  fuel_type: 'petrol',
  body_type: 'sedan',
  trim_level: 'base',
  condition: 'new',
  year: 2024,
  price: 50000,
};

export const dealerInputFixture: DealerInput = {
  name: 'Main Dealer',
  city: 'Kyiv',
  country: 'UA',
  employees_count: 10,
  manufacturer_id: ['1'],
};

export const employeeInputFixture: EmployeeInput = {
  first_name: 'John',
  last_name: 'Doe',
  email: 'john@example.com',
  phone: '+380501234567',
  status: 'active',
  salary: 5000,
  dealer_id: 1,
  department: 'Sales',
  position: 'Manager',
  hire_date: '2024-01-01',
  fired_date: null,
  address: '123 Main St',
};

export const manufacturerInputFixture: ManufacturerInput = {
  name: 'Toyota',
  country: 'JP',
  dealer_id: ['1'],
};

export const saleInputFixture: SaleInput = {
  car_id: 1,
  dealer_id: 1,
  employee_id: 1,
  list_price: 50000,
  sold_price: 48000,
  sold_at: '2024-06-01T12:00:00Z',
};

export const translateInputFixture = {
  alias: 'welcome',
  service: 'front' as const,
  english: 'Welcome',
  ukrainian: 'Ласкаво просимо',
  spain: 'Bienvenido',
  french: 'Bienvenue',
  german: 'Willkommen',
};

export const userInputFixture: UserInput = {
  name: 'John Doe',
  email: 'john@example.com',
};

export const manufacturerFixture: Manufacturer = {
  id: 1,
  dealers: [],
  dealer_id: ['1'],
  name: 'Toyota',
  country: 'JP',
  cars_count: 100,
  dealers_count: 10,
};

export const dealerFixture: Dealer = {
  id: 1,
  manufacturer_id: ['1'],
  name: 'Main Dealer',
  city: 'Kyiv',
  country: 'UA',
  employees_count: 10,
  cars_count: 5,
  manufacturers: [manufacturerFixture],
};

export const carFixture: Car = {
  id: 1,
  manufacturer_id: 1,
  dealer_id: 1,
  model: 'Model S',
  color: 'Red',
  vin: '1HGCM82633A123456',
  engine_volume: 2.0,
  status: 'active',
  transmission: 'automatic',
  drive_type: 'awd',
  fuel_type: 'petrol',
  body_type: 'sedan',
  trim_level: 'base',
  condition: 'new',
  year: 2024,
  price: 50000,
  manufacturer: manufacturerFixture,
  dealer: dealerFixture,
};

export const employeeFixture: Employee = {
  id: 1,
  first_name: 'John',
  last_name: 'Doe',
  email: 'john@example.com',
  phone: '+380501234567',
  status: 'active',
  salary: 5000,
  dealer_id: 1,
  dealer: dealerFixture,
  department: 'Sales',
  position: 'Manager',
  hire_date: '2024-01-01',
  fired_date: null,
  address: '123 Main St',
};

export const saleFixture: Sale = {
  id: 1,
  car: carFixture,
  dealer: dealerFixture,
  employee: employeeFixture,
  list_price: 50000,
  sold_price: 48000,
  sold_at: '2024-06-01T12:00:00Z',
};

export const translateFixture: Translate = {
  id: 1,
  alias: 'welcome',
  service: 'front',
  english: 'Welcome',
  ukrainian: 'Ласкаво просимо',
  spain: 'Bienvenido',
  french: 'Bienvenue',
  german: 'Willkommen',
};

export const userFixture: User = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  employee_id: 1,
};
