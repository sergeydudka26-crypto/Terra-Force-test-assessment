import { Dealer } from "./Dealer";
import { Manufacturer } from "./Manufacturer";

export type Car = {
    id: number;
    manufacturer_id: number;
    dealer_id: number;
    model: string;
    color: string;
    vin: string;
    engine_volume: number | null;
    status: string;
    transmission: string;
    drive_type: string;
    fuel_type: string;
    body_type: string;
    trim_level: string;
    condition: string;
    year: number;
    price: number;
    manufacturer: Manufacturer;
    dealer: Dealer;
};

export type CarInput = Omit<Car, "id" | "manufacturer" | "dealer">;
