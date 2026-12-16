import { Manufacturer, ManufacturerInput } from "../types/Manufacturer";
import { createResource } from "./resource";

export const ManufacturersAPI = {
    ...createResource<Manufacturer, ManufacturerInput>("/manufacturers"),
};
