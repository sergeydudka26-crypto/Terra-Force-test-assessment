import { Sale, SaleInput } from '../types/Sale';
import { createResource } from './resource';
import { API_CONFIG } from '@/src/config/api';

export const SalesAPI = {
  ...createResource<Sale, SaleInput>(API_CONFIG.SALES),
};
