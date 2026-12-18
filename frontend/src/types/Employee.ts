import { Dealer } from './Dealer';

export type Employee = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  status: string;
  salary: number;
  dealer_id: number;
  dealer?: Dealer;
  department: string;
  position: string;
  hire_date: string;
  fired_date: string | null;
  address: string | null;
};

export type EmployeeInput = Omit<Employee, 'id'>;
