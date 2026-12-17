import { Car, CarInput } from "../types/Car";
import { createResource } from "./resource";
import { API_CONFIG } from "@/src/config/api";

export const CarsAPI = {
    ...createResource<Car, CarInput>(API_CONFIG.CARS),
};
