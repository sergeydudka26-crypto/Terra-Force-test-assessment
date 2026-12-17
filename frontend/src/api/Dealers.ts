import { Dealer, DealerInput } from "../types/Dealer";
import { createResource } from "./resource";
import { API_CONFIG } from "@/src/config/api";

export const DealersAPI = {
    ...createResource<Dealer, DealerInput>(API_CONFIG.DEALERS),
};
