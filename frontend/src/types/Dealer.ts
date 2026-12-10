import { Manufacturer } from "./Manufacturer";

export type Dealer = {
    id: number;
    manufacturer_id: string[];
    name: string;
    city: string;
    country: string;
    employees_count: number;
    cars_count?: number;
    manufacturers: Manufacturer[];
};

export type DealerInput = Pick<
    Dealer,
    "name" | "city" | "country" | "employees_count" | "manufacturer_id"
>;
