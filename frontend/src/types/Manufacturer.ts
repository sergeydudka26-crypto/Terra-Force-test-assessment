import { Dealer } from "./Dealer";

export type Manufacturer = {
    id: number;
    dealers: Dealer[];
    dealer_id: string[];
    name: string;
    country: string;
    cars_count?: number;
    dealers_count?: number;
};

export type ManufacturerInput = Pick<
    Manufacturer,
    "name" | "country" | "dealer_id"
>;
