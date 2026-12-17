import { Employee, EmployeeInput } from "../types/Employee";
import { createResource } from "./resource";
import { API_CONFIG } from "@/src/config/api";

export const EmployeesAPI = {
    ...createResource<Employee, EmployeeInput>(API_CONFIG.EMPLOYEES),
};
