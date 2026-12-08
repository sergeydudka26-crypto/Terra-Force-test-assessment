export type Manufacturer = {
    id: number;
    name: string;
    country: string;
    cars_count?: number;
    dealers_count?: number;
};

export type ManufacturerInput = Pick<Manufacturer, "name" | "country">;
