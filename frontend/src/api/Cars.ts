import { Car, CarInput } from "../types/Car";
import { createResource } from "./resource";

export const CarsAPI = {
    ...createResource<Car, CarInput>("/cars"),
};
