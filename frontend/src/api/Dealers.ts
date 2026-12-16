import { Dealer, DealerInput } from "../types/Dealer";
import { createResource } from "./resource";

export const DealersAPI = {
    ...createResource<Dealer, DealerInput>("/dealers"),
};
