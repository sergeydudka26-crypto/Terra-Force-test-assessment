import { Manufacturer, ManufacturerInput } from "../types/Manufacturer";
import { createResource } from "./resource";
import { API_CONFIG } from "@/src/config/api";

export const ManufacturersAPI = {
    ...createResource<Manufacturer, ManufacturerInput>(API_CONFIG.MANUFACTURERS),
};
