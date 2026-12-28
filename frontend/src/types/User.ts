export interface User {
  id: number;
  name: string;
  email: string;
  employee_id?: number | null;
  employee?: {
    full_name: string;
  } | null;
  created_at?: string;
  updated_at?: string;
}

export interface UserInput {
  name: string;
  email: string;
  password?: string;
  employee_id?: number | null;
}
