import type { EnumOption } from './index';

export type CarTrim = 'base' | 'comfort' | 'business' | 'premium' | 'sport';

export type CarTrimList = EnumOption<CarTrim>;

export const carTrimList: CarTrimList[] = [
  { enum: 'base', label: 'car_trim.base' },
  { enum: 'comfort', label: 'car_trim.comfort' },
  { enum: 'business', label: 'car_trim.business' },
  { enum: 'premium', label: 'car_trim.premium' },
  { enum: 'sport', label: 'car_trim.sport' },
];
