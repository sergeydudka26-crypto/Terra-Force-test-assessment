export type Dealer = {
    id: number;
    manufacturer_id: number[];
    name: string;
    city: string;
    country: string;
    employees_count: number;
    cars_count?: number;
};

export type DealerInput = Pick<
    Dealer,
    "name" | "city" | "country" | "employees_count" | "manufacturer_id"
>;
