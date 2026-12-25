import type { EnumOption } from './index';

export type EmployeeStatus = 'active' | 'inactive';
export type EmployeeStatusList = EnumOption<EmployeeStatus>;

export const employeeStatusList: EmployeeStatusList[] = [
  { enum: 'active', label: 'employee_status.active' },
  { enum: 'inactive', label: 'employee_status.inactive' },
];
