import type { EnumOption } from './index';

export type CarStatus = 'in_transit' | 'in_stock' | 'reserved' | 'sold' | 'withdrawn';

export type CarStatusList = EnumOption<CarStatus>;

export const carStatusList: CarStatusList[] = [
  { enum: 'in_transit', label: 'car_status.in_transit' },
  { enum: 'in_stock', label: 'car_status.in_stock' },
  { enum: 'reserved', label: 'car_status.reserved' },
  { enum: 'sold', label: 'car_status.sold' },
  { enum: 'withdrawn', label: 'car_status.withdrawn' },
];
