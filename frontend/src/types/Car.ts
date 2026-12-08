import { Dealer } from "./Dealer";
import { Manufacturer } from "./Manufacturer";

export type Car = {
    id: number;
    model: string;
    size: string;
    color: string;
    fuel: string;
    manufacturer: Manufacturer;
    dealer: Dealer;
};

export type CarInput = Pick<Car, "model" | "size" | "color" | "fuel"> & {
    manufacturer_id: number;
    dealer_id: number;
};
