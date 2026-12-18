import { Car } from './Car';
import { Dealer } from './Dealer';
import { Employee } from './Employee';

export type Sale = {
  id: number;
  car: Car;
  dealer: Dealer;
  employee: Employee;
  list_price: number;
  sold_price: number;
  sold_at: string;
};

// Based on the controller, it only supports index/show, so we might not need SaleInput right now.
// However, the resource pattern usually requires it.
export type SaleInput = Omit<Sale, 'id' | 'car' | 'dealer' | 'employee'> & {
  car_id: number;
  dealer_id: number;
  employee_id: number;
};
