export interface User {
  id: number;
  name: string;
  email: string;
  employee_id?: number | null;
}

export interface UserInput {
  name: string;
  email: string;
  password?: string;
  confirm_password?: string;
  employee_id?: number | null;
}
