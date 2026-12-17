import { User, UserInput } from "../types/User";
import { createResource } from "./resource";
import { API_CONFIG } from "@/src/config/api";

export const UsersAPI = {
    ...createResource<User, UserInput>(API_CONFIG.USERS),
};
